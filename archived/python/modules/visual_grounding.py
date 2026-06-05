"""
LADA - Visual Grounding
AI-powered screen understanding using multimodal models (Gemini Vision).
Sends screenshots to vision AI for element identification and coordinate extraction.

Features:
- Screenshot-based UI element identification
- Natural language element finding with bounding boxes
- Screen description for autonomous agent context
- Fallback to OCR when vision API unavailable
"""

import os
import logging
import json
import re
import base64
from typing import Optional, Dict, Any, List, Tuple
from dataclasses import dataclass, field
from pathlib import Path

logger = logging.getLogger(__name__)

# Try Gemini Vision
try:
    import google.genai as genai
    GEMINI_VISION_OK = True
except ImportError:
    GEMINI_VISION_OK = False

# Fallback OCR
try:
    from modules.screenshot_analysis import ScreenshotAnalyzer
    OCR_OK = True
except ImportError:
    OCR_OK = False


@dataclass
class UIElement:
    """A detected UI element with location"""
    label: str
    element_type: str  # button, input, link, text, icon, menu, etc.
    x: int = 0
    y: int = 0
    width: int = 0
    height: int = 0
    confidence: float = 0.0
    text: str = ""

    @property
    def center(self) -> Tuple[int, int]:
        return (self.x + self.width // 2, self.y + self.height // 2)


@dataclass
class ScreenDescription:
    """Structured description of what's on screen"""
    summary: str = ""
    elements: List[UIElement] = field(default_factory=list)
    active_app: str = ""
    visible_text: str = ""
    layout: str = ""  # e.g., "navigation bar at top, content area, sidebar on right"


class VisualGrounder:
    """
    AI-powered visual grounding for screen understanding.

    Uses Gemini Vision or similar multimodal models to analyze screenshots
    and identify UI elements, their positions, and their functions.
    """

    def __init__(self):
        self.gemini_client = None
        self.model_name = 'gemini-2.0-flash'
        self.ocr_fallback = None

        # Initialize Gemini Vision
        api_key = os.getenv('GEMINI_API_KEY', '')
        if GEMINI_VISION_OK and api_key:
            try:
                self.gemini_client = genai.Client(api_key=api_key)
                logger.info("[VisualGrounding] Gemini Vision initialized")
            except Exception as e:
                logger.warning(f"[VisualGrounding] Gemini init failed: {e}")

        # OCR fallback
        if OCR_OK:
            try:
                self.ocr_fallback = ScreenshotAnalyzer()
            except Exception:
                pass

    def _load_image_as_base64(self, image_path: str) -> Optional[str]:
        """Load an image file and encode as base64."""
        try:
            with open(image_path, 'rb') as f:
                return base64.b64encode(f.read()).decode('utf-8')
        except Exception as e:
            logger.error(f"[VisualGrounding] Failed to load image: {e}")
            return None

    def _query_vision(self, image_path: str, prompt: str) -> Optional[str]:
        """Send image + prompt to Gemini Vision API."""
        if not self.gemini_client:
            return None

        try:
            # Upload the image file
            with open(image_path, 'rb') as f:
                image_data = f.read()

            from google.genai import types
            image_part = types.Part.from_bytes(data=image_data, mime_type='image/png')

            response = self.gemini_client.models.generate_content(
                model=self.model_name,
                contents=[prompt, image_part],
            )

            if response and response.text:
                return response.text.strip()
        except Exception as e:
            logger.error(f"[VisualGrounding] Vision query failed: {e}")

        return None

    def describe_screen(self, screenshot_path: str) -> ScreenDescription:
        """
        Get a structured description of what's visible on screen.
        """
        desc = ScreenDescription()

        # Try vision AI first
        result = self._query_vision(screenshot_path, (
            "Describe this screenshot of a computer screen. Include:\n"
            "1. What application/website is open\n"
            "2. Main content visible\n"
            "3. Notable UI elements (buttons, menus, inputs)\n"
            "4. Overall layout structure\n"
            "Be concise and factual."
        ))

        if result:
            desc.summary = result
            return desc

        # Fallback to OCR
        if self.ocr_fallback:
            try:
                analysis = self.ocr_fallback.analyze_screenshot(screenshot_path)
                if analysis:
                    desc.visible_text = analysis.get('text', '')
                    desc.summary = f"Screen text: {desc.visible_text[:300]}"
            except Exception:
                pass

        return desc

    def find_element(self, screenshot_path: str, element_description: str) -> Optional[UIElement]:
        """
        Find a specific UI element by description and return its location.

        Args:
            screenshot_path: Path to screenshot
            element_description: Natural language description of element to find

        Returns:
            UIElement with approximate coordinates, or None
        """
        result = self._query_vision(screenshot_path, (
            f"Find this UI element in the screenshot: '{element_description}'\n\n"
            f"Return a JSON object with:\n"
            f'- "found": true/false\n'
            f'- "label": element text/description\n'
            f'- "type": button/input/link/text/icon/menu\n'
            f'- "x": approximate x coordinate (pixels from left)\n'
            f'- "y": approximate y coordinate (pixels from top)\n'
            f'- "width": approximate width\n'
            f'- "height": approximate height\n'
            f'- "confidence": 0.0-1.0\n\n'
            f"Return ONLY valid JSON."
        ))

        if not result:
            return None

        try:
            json_match = re.search(r'\{[^}]+\}', result, re.DOTALL)
            if json_match:
                data = json.loads(json_match.group())
                if data.get('found', False):
                    return UIElement(
                        label=data.get('label', element_description),
                        element_type=data.get('type', 'unknown'),
                        x=int(data.get('x', 0)),
                        y=int(data.get('y', 0)),
                        width=int(data.get('width', 50)),
                        height=int(data.get('height', 30)),
                        confidence=float(data.get('confidence', 0.5)),
                    )
        except (json.JSONDecodeError, ValueError) as e:
            logger.debug(f"[VisualGrounding] Parse error: {e}")

        return None

    def identify_elements(self, screenshot_path: str, task_description: str = "") -> List[UIElement]:
        """
        Identify all interactive UI elements in a screenshot.

        Args:
            screenshot_path: Path to screenshot
            task_description: Optional task context for relevance filtering

        Returns:
            List of UIElement objects with locations
        """
        task_ctx = f"\nTask context: {task_description}" if task_description else ""
        result = self._query_vision(screenshot_path, (
            f"Identify all interactive UI elements (buttons, links, inputs, menus) "
            f"in this screenshot.{task_ctx}\n\n"
            f"Return a JSON array of objects, each with:\n"
            f'- "label": element text\n'
            f'- "type": button/input/link/dropdown/checkbox/tab\n'
            f'- "x": x coordinate\n'
            f'- "y": y coordinate\n'
            f'- "width": width\n'
            f'- "height": height\n\n'
            f"Return ONLY valid JSON array. Limit to 15 most important elements."
        ))

        if not result:
            return []

        elements = []
        try:
            json_match = re.search(r'\[.*\]', result, re.DOTALL)
            if json_match:
                items = json.loads(json_match.group())
                for item in items[:15]:
                    elements.append(UIElement(
                        label=item.get('label', ''),
                        element_type=item.get('type', 'unknown'),
                        x=int(item.get('x', 0)),
                        y=int(item.get('y', 0)),
                        width=int(item.get('width', 50)),
                        height=int(item.get('height', 30)),
                    ))
        except (json.JSONDecodeError, ValueError):
            pass

        return elements

    def get_click_target(self, screenshot_path: str, description: str) -> Optional[Tuple[int, int]]:
        """
        Convenience method: find element and return click coordinates.

        Returns:
            (x, y) center coordinates or None
        """
        element = self.find_element(screenshot_path, description)
        if element:
            return element.center
        return None

    # =========================================================
    # SET-OF-MARK (SoM) VISUAL GROUNDING - SeeAct Style
    # =========================================================

    def _annotate_screenshot_with_markers(
        self, image_path: str, output_path: Optional[str] = None
    ) -> Tuple[Optional[str], Dict[int, Dict[str, int]]]:
        """
        Annotate a screenshot with numbered markers on detected interactive regions.

        Uses OCR detection and edge/contour finding to identify UI elements,
        then draws numbered boxes around each one.

        Args:
            image_path: Path to original screenshot
            output_path: Optional path for annotated image (auto-generated if None)

        Returns:
            Tuple of (annotated_image_path, marker_map)
            marker_map: {marker_number: {"x": int, "y": int, "width": int, "height": int, ...}}
        """
        # Step 1: Detect candidate elements using OCR and Contours
        elements: List[UIElement] = []

        # Try OCR first
        ocr_elems = self.detect_elements_ocr(image_path)
        if ocr_elems:
            elements.extend(ocr_elems)

        # Try Contours
        contour_elems = self.detect_elements_contours(image_path)
        if contour_elems:
            # Add contour elements if they don't significantly overlap with OCR elements
            for c_el in contour_elems:
                overlap = False
                for o_el in ocr_elems:
                    intersect_x1 = max(c_el.x, o_el.x)
                    intersect_y1 = max(c_el.y, o_el.y)
                    intersect_x2 = min(c_el.x + c_el.width, o_el.x + o_el.width)
                    intersect_y2 = min(c_el.y + c_el.height, o_el.y + o_el.height)

                    if intersect_x2 > intersect_x1 and intersect_y2 > intersect_y1:
                        area_intersect = (intersect_x2 - intersect_x1) * (intersect_y2 - intersect_y1)
                        area_c = c_el.width * c_el.height
                        if area_c > 0 and (area_intersect / area_c) > 0.5:
                            overlap = True
                            break
                if not overlap:
                    elements.append(c_el)

        # Step 2: Fall back to grid cell edge density scan if no elements detected
        if not elements:
            logger.info("[VisualGrounding] OCR and contours detected no elements, falling back to grid density scan")
            grid_markers = self._detect_grid_edge_density_regions(image_path)
            elements.extend(grid_markers)

        # Limit to top 50 elements for clarity and prompt length
        elements = elements[:50]

        # Step 3: Draw markers on image
        try:
            from PIL import Image, ImageDraw, ImageFont
        except ImportError:
            logger.warning("[VisualGrounding] Pillow not available for SoM")
            return None, {}

        try:
            img = Image.open(image_path)
            draw = ImageDraw.Draw(img)

            try:
                font = ImageFont.truetype("arial.ttf", 12)
            except Exception:
                font = ImageFont.load_default()

            marker_map: Dict[int, Dict[str, int]] = {}
            colors = getattr(self, '_SOM_COLORS', [(255, 0, 0)])

            for idx, elem in enumerate(elements):
                marker_num = idx + 1
                color = colors[idx % len(colors)]

                # Draw bounding box rectangle
                draw.rectangle(
                    [elem.x, elem.y, elem.x + elem.width, elem.y + elem.height],
                    outline=color, width=2
                )

                # Draw circular numbered badge at top-left
                bx = max(0, elem.x - 5)
                by = max(0, elem.y - 5)
                r = 10
                draw.ellipse(
                    [bx - r, by - r, bx + r, by + r],
                    fill=color, outline=(255, 255, 255)
                )

                text = str(marker_num)
                text_bbox = draw.textbbox((0, 0), text, font=font)
                tw = text_bbox[2] - text_bbox[0]
                th = text_bbox[3] - text_bbox[1]
                draw.text(
                    (bx - tw // 2, by - th // 2 - 1),
                    text, fill=(255, 255, 255), font=font
                )

                # Store marker info
                marker_map[marker_num] = {
                    'x': elem.x,
                    'y': elem.y,
                    'width': elem.width,
                    'height': elem.height,
                    'center_x': elem.x + elem.width // 2,
                    'center_y': elem.y + elem.height // 2,
                }

            if output_path is None:
                p = Path(image_path)
                output_path = str(p.parent / f"{p.stem}.marked{p.suffix}")

            img.save(output_path)
            logger.info(f"[VisualGrounding] SoM: Annotated {len(elements)} markers using OCR/contours/grid")
            return output_path, marker_map

        except Exception as e:
            logger.error(f"[VisualGrounding] SoM annotation drawing failed: {e}")
            return None, {}

    def _detect_grid_edge_density_regions(self, image_path: str) -> List[UIElement]:
        """Detect regions based on grid edge density as fallback."""
        try:
            from PIL import Image, ImageFilter
            img = Image.open(image_path)
            width, height = img.size
            gray = img.convert('L')
            edges = gray.filter(ImageFilter.FIND_EDGES)

            elements = []
            cell_width = max(100, width // 20)
            cell_height = max(50, height // 20)
            min_edge_density = 0.05

            for row in range(0, height - cell_height, cell_height // 2):
                for col in range(0, width - cell_width, cell_width // 2):
                    edge_crop = edges.crop((col, row, col + cell_width, row + cell_height))
                    pixels = list(edge_crop.getdata())
                    edge_count = sum(1 for p in pixels if p > 100)
                    density = edge_count / len(pixels) if pixels else 0

                    if density > min_edge_density:
                        overlaps = False
                        for existing in elements:
                            if (abs(col - existing.x) < cell_width // 2 and
                                abs(row - existing.y) < cell_height // 2):
                                overlaps = True
                                break

                        if not overlaps:
                            elements.append(UIElement(
                                label=f"grid_{col}_{row}",
                                element_type="region",
                                x=col,
                                y=row,
                                width=cell_width,
                                height=cell_height,
                            ))
            return elements
        except Exception:
            return []

    def find_element_som(
        self, screenshot_path: str, element_description: str
    ) -> Optional[UIElement]:
        """
        Find a UI element using Set-of-Mark (SoM) prompting.

        This is more accurate than direct coordinate estimation because:
        1. We detect candidate regions and number them
        2. Vision model only needs to identify which NUMBER corresponds to the element
        3. We use the pre-computed coordinates of that numbered region

        Args:
            screenshot_path: Path to screenshot
            element_description: Natural language description of element to find

        Returns:
            UIElement with precise coordinates, or None
        """
        # Step 1: Annotate screenshot with markers
        annotated_path, marker_map = self._annotate_screenshot_with_markers(screenshot_path)

        if not annotated_path or not marker_map:
            # Fall back to standard method
            logger.debug("[VisualGrounding] SoM failed, using standard find_element")
            return self.find_element(screenshot_path, element_description)

        # Step 2: Ask vision model which marker corresponds to the target
        marker_list = ', '.join(str(n) for n in sorted(marker_map.keys()))
        result = self._query_vision(annotated_path, (
            f"This screenshot has numbered red boxes marking different UI elements.\n"
            f"Available markers: {marker_list}\n\n"
            f"Find the marker number that best matches: '{element_description}'\n\n"
            f"Return JSON: {{\"marker\": <number>, \"confidence\": 0.0-1.0, \"reason\": \"why this marker\"}}\n"
            f"If no marker matches, return {{\"marker\": null, \"confidence\": 0.0}}\n"
            f"Return ONLY valid JSON."
        ))

        if not result:
            return None

        # Step 3: Parse response and return element with marker coordinates
        try:
            json_match = re.search(r'\{[^}]+\}', result, re.DOTALL)
            if json_match:
                data = json.loads(json_match.group())
                marker_num = data.get('marker')
                confidence = float(data.get('confidence', 0.0))

                if marker_num is not None and marker_num in marker_map:
                    m = marker_map[marker_num]
                    return UIElement(
                        label=element_description,
                        element_type='detected',
                        x=m['x'],
                        y=m['y'],
                        width=m['width'],
                        height=m['height'],
                        confidence=confidence,
                    )
        except (json.JSONDecodeError, ValueError, KeyError) as e:
            logger.debug(f"[VisualGrounding] SoM parse error: {e}")

        return None

    def identify_elements_som(
        self, screenshot_path: str, task_description: str = ""
    ) -> List[UIElement]:
        """
        Identify all interactive UI elements using Set-of-Mark prompting.

        Args:
            screenshot_path: Path to screenshot
            task_description: Optional task context

        Returns:
            List of UIElement objects with precise locations
        """
        # Step 1: Annotate screenshot with markers
        annotated_path, marker_map = self._annotate_screenshot_with_markers(screenshot_path)

        if not annotated_path or not marker_map:
            return self.identify_elements(screenshot_path, task_description)

        # Step 2: Ask vision model to describe each marker
        task_ctx = f"\nTask context: {task_description}" if task_description else ""
        marker_list = ', '.join(str(n) for n in sorted(marker_map.keys()))

        result = self._query_vision(annotated_path, (
            f"This screenshot has numbered red boxes marking UI elements.\n"
            f"Markers: {marker_list}{task_ctx}\n\n"
            f"For each marker that contains an interactive element (button, link, input, etc.), "
            f"describe what it is.\n\n"
            f"Return JSON array: [{{\"marker\": <number>, \"label\": \"text\", \"type\": \"button/link/input/etc\"}}]\n"
            f"Only include markers with actual interactive elements. Return ONLY valid JSON."
        ))

        if not result:
            return []

        elements = []
        try:
            json_match = re.search(r'\[.*\]', result, re.DOTALL)
            if json_match:
                items = json.loads(json_match.group())
                for item in items:
                    marker_num = item.get('marker')
                    if marker_num in marker_map:
                        m = marker_map[marker_num]
                        elements.append(UIElement(
                            label=item.get('label', f'Marker {marker_num}'),
                            element_type=item.get('type', 'unknown'),
                            x=m['x'],
                            y=m['y'],
                            width=m['width'],
                            height=m['height'],
                            confidence=0.8,  # SoM generally more confident
                        ))
        except (json.JSONDecodeError, ValueError):
            pass

        return elements

    def get_click_target_som(
        self, screenshot_path: str, description: str
    ) -> Optional[Tuple[int, int]]:
        """
        Get click coordinates using SoM-enhanced element finding.

        Returns:
            (x, y) center coordinates or None
        """
        element = self.find_element_som(screenshot_path, description)
        if element:
            return element.center
        return None

    # =========================================================
    # PHASE 4 ENHANCEMENTS — Fallback Backends + Helpers
    # =========================================================

    # High-contrast marker palette for SoM annotations
    _SOM_COLORS = [
        (255, 69, 58), (50, 215, 75), (0, 122, 255), (255, 159, 10),
        (175, 82, 222), (255, 214, 10), (90, 200, 250), (255, 55, 95),
    ]

    def detect_elements_ocr(self, screenshot_path: str) -> List[UIElement]:
        """
        Detect text-bearing UI elements via Tesseract OCR bounding boxes.

        Does not require Gemini Vision — works fully offline.
        """
        try:
            import pytesseract
            from PIL import Image
        except ImportError:
            logger.debug("[VisualGrounding] pytesseract/PIL not available for OCR detection")
            return []

        try:
            img = Image.open(screenshot_path)
            data = pytesseract.image_to_data(img, output_type=pytesseract.Output.DICT)
            elements = []
            n = len(data["text"])

            for i in range(n):
                text = (data["text"][i] or "").strip()
                if not text or len(text) < 2:
                    continue

                x = data["left"][i]
                y = data["top"][i]
                w = data["width"][i]
                h = data["height"][i]

                if w * h < 200:  # minimum area threshold
                    continue

                conf = float(data["conf"][i]) if str(data["conf"][i]) != "-1" else 0.0

                # Heuristic element type from text content
                elem_type = "text"
                text_lower = text.lower()
                if any(kw in text_lower for kw in ["submit", "ok", "cancel", "search", "sign", "login", "buy", "add", "next", "back"]):
                    elem_type = "button"
                elif any(kw in text_lower for kw in ["http", "www", ".com", ".org", ".net"]):
                    elem_type = "link"

                elements.append(UIElement(
                    label=text[:40],
                    element_type=elem_type,
                    x=x, y=y, width=w, height=h,
                    confidence=conf / 100.0,
                    text=text,
                ))

            return elements
        except Exception as e:
            logger.debug(f"[VisualGrounding] OCR element detection failed: {e}")
            return []

    def detect_elements_contours(self, screenshot_path: str) -> List[UIElement]:
        """
        Detect UI elements via OpenCV edge detection and contours.

        Works without any ML model or API — purely geometric.
        """
        try:
            import cv2, numpy as np
            from PIL import Image
        except ImportError:
            logger.debug("[VisualGrounding] OpenCV/numpy not available for contour detection")
            return []

        try:
            img = Image.open(screenshot_path)
            arr = np.array(img)
            gray = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY)
            edges = cv2.Canny(gray, 50, 150)
            kernel = np.ones((3, 3), np.uint8)
            dilated = cv2.dilate(edges, kernel, iterations=2)

            contours, _ = cv2.findContours(dilated, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

            elements = []
            for contour in contours:
                x, y, w, h = cv2.boundingRect(contour)
                if w * h < 200 or w < 10 or h < 10:
                    continue

                aspect = w / max(h, 1)
                if 1.5 < aspect < 8 and h < 60:
                    elem_type = "button"
                elif aspect > 3 and h < 40:
                    elem_type = "input"
                else:
                    elem_type = "unknown"

                elements.append(UIElement(
                    label=f"region_{x}_{y}",
                    element_type=elem_type,
                    x=x, y=y, width=w, height=h,
                    confidence=0.3,
                ))

            elements.sort(key=lambda e: (e.y // 50, e.x))
            return elements
        except Exception as e:
            logger.debug(f"[VisualGrounding] Contour element detection failed: {e}")
            return []

    def annotate_image_colored(
        self,
        screenshot_path: str,
        elements: List[UIElement],
        output_path: Optional[str] = None,
    ) -> Optional[str]:
        """
        Draw color-coded numbered SoM markers on a screenshot.

        Returns path to annotated image.
        """
        try:
            from PIL import Image, ImageDraw, ImageFont
        except ImportError:
            return None

        try:
            img = Image.open(screenshot_path).copy()
            draw = ImageDraw.Draw(img)

            try:
                font = ImageFont.truetype("arial.ttf", 14)
                small_font = ImageFont.truetype("arial.ttf", 11)
            except Exception:
                font = ImageFont.load_default()
                small_font = font

            for idx, elem in enumerate(elements):
                color = self._SOM_COLORS[idx % len(self._SOM_COLORS)]

                # Bounding box
                draw.rectangle(
                    [elem.x, elem.y, elem.x + elem.width, elem.y + elem.height],
                    outline=color, width=2,
                )

                # Numbered circle marker at center
                cx, cy = elem.center
                r = 12
                draw.ellipse(
                    [cx - r, cy - r, cx + r, cy + r],
                    fill=color, outline=(255, 255, 255),
                )
                text = str(idx + 1)
                text_bbox = draw.textbbox((0, 0), text, font=small_font)
                tw = text_bbox[2] - text_bbox[0]
                th = text_bbox[3] - text_bbox[1]
                draw.text(
                    (cx - tw // 2, cy - th // 2),
                    text, fill=(255, 255, 255), font=small_font,
                )

                # Label
                label = f"{idx + 1}: {elem.label[:30]}"
                draw.text(
                    (elem.x, elem.y + elem.height + 2),
                    label, fill=color, font=small_font,
                )

            if output_path is None:
                p = Path(screenshot_path)
                output_path = str(p.parent / f"{p.stem}_som_v2{p.suffix}")

            img.save(output_path)
            return output_path
        except Exception as e:
            logger.error(f"[VisualGrounding] Colored annotation failed: {e}")
            return None

    @staticmethod
    def get_element_list_prompt(elements: List[UIElement]) -> str:
        """
        Build a text prompt listing all detected elements.

        Suitable for injection into a VLM prompt alongside the annotated image.
        """
        if not elements:
            return "No interactive elements detected."

        lines = ["Detected UI elements:"]
        for idx, elem in enumerate(elements, 1):
            lines.append(
                f"  [{idx}] {elem.element_type}: \"{elem.label}\" "
                f"at ({elem.x},{elem.y}) size {elem.width}×{elem.height}"
            )
        return "\n".join(lines)

