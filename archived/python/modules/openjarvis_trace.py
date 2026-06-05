import os
import sqlite3
import time
import json
import logging
import subprocess
from datetime import datetime
from pathlib import Path
from typing import Dict, Any, List, Optional, Tuple

logger = logging.getLogger(__name__)

class JarvisTraceRecorder:
    """
    SQLite-backed action recorder for user action histories (OpenJarvis Primitives).
    Logs keyboard, mouse, and system events alongside screenshots, and tracks
    execution telemetry (latency, estimated FLOPs, and energy usage).
    """

    def __init__(self, db_path: Optional[str] = None):
        if db_path:
            self.db_path = Path(db_path)
        else:
            self.db_path = Path(os.path.dirname(os.path.dirname(__file__))) / 'data' / 'jarvis_trace.db'

        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self._current_trace_id: Optional[str] = None
        self._trace_start_time: float = 0.0
        self._init_db()

    def _init_db(self):
        """Initialize SQLite schema for trace logs."""
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    CREATE TABLE IF NOT EXISTS traces (
                        id TEXT PRIMARY KEY,
                        name TEXT NOT NULL,
                        description TEXT,
                        created_at TEXT NOT NULL,
                        duration REAL DEFAULT 0.0,
                        total_flops REAL DEFAULT 0.0,
                        total_energy REAL DEFAULT 0.0,
                        device_info TEXT
                    )
                """)
                cursor.execute("""
                    CREATE TABLE IF NOT EXISTS trace_events (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        trace_id TEXT NOT NULL,
                        timestamp REAL NOT NULL,
                        event_type TEXT NOT NULL,
                        details TEXT,
                        screenshot_path TEXT,
                        latency REAL DEFAULT 0.0,
                        flops REAL DEFAULT 0.0,
                        energy REAL DEFAULT 0.0,
                        FOREIGN KEY (trace_id) REFERENCES traces (id) ON DELETE CASCADE
                    )
                """)
                conn.commit()
            logger.info(f"[OpenJarvis] SQLite database initialized at {self.db_path}")
        except Exception as e:
            logger.error(f"[OpenJarvis] Failed to initialize SQLite database: {e}")

    def start_trace(self, name: str, description: str = "") -> str:
        """
        Start a new recording trace.
        """
        self._current_trace_id = f"trace_{int(time.time())}_{name.lower().replace(' ', '_')[:20]}"
        self._trace_start_time = time.time()
        created_at = datetime.now().isoformat()
        device_info = self._get_device_info()

        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "INSERT INTO traces (id, name, description, created_at, device_info) VALUES (?, ?, ?, ?, ?)",
                    (self._current_trace_id, name, description, created_at, json.dumps(device_info))
                )
                conn.commit()
            logger.info(f"[OpenJarvis] Started trace: {self._current_trace_id} ({name})")
        except Exception as e:
            logger.error(f"[OpenJarvis] Failed to insert trace metadata: {e}")

        return self._current_trace_id

    def record_event(
        self,
        event_type: str,
        details: Dict[str, Any],
        screenshot_path: str = "",
        latency: float = 0.0,
        flops: float = 0.0,
        energy: float = 0.0
    ) -> bool:
        """
        Record a single action or system event.
        """
        if not self._current_trace_id:
            logger.warning("[OpenJarvis] Cannot record event: No active trace session.")
            return False

        timestamp = time.time() - self._trace_start_time

        # If energy or FLOPs not provided, estimate them
        if energy <= 0.0 and latency > 0.0:
            gpu_active = (event_type == "llm_query")
            energy = self.estimate_energy(latency, gpu_active)

        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute("""
                    INSERT INTO trace_events (trace_id, timestamp, event_type, details, screenshot_path, latency, flops, energy)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    self._current_trace_id,
                    timestamp,
                    event_type,
                    json.dumps(details),
                    screenshot_path,
                    latency,
                    flops,
                    energy
                ))
                conn.commit()
            return True
        except Exception as e:
            logger.error(f"[OpenJarvis] Failed to insert trace event: {e}")
            return False

    def stop_trace(self) -> Optional[Dict[str, Any]]:
        """
        Stop the active trace recording and compile telemetry metrics.
        """
        if not self._current_trace_id:
            logger.warning("[OpenJarvis] No active trace to stop.")
            return None

        trace_id = self._current_trace_id
        duration = time.time() - self._trace_start_time

        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                # Aggregate total flops, total energy from trace_events
                cursor.execute(
                    "SELECT SUM(flops), SUM(energy) FROM trace_events WHERE trace_id = ?",
                    (trace_id,)
                )
                total_flops, total_energy = cursor.fetchone()
                total_flops = total_flops or 0.0
                total_energy = total_energy or 0.0

                # Update the trace record
                cursor.execute(
                    "UPDATE traces SET duration = ?, total_flops = ?, total_energy = ? WHERE id = ?",
                    (duration, total_flops, total_energy, trace_id)
                )
                conn.commit()

                # Load final trace data
                cursor.execute("SELECT * FROM traces WHERE id = ?", (trace_id,))
                row = cursor.fetchone()
                if row:
                    summary = {
                        "id": row[0],
                        "name": row[1],
                        "description": row[2],
                        "created_at": row[3],
                        "duration": row[4],
                        "total_flops": row[5],
                        "total_energy": row[6],
                    }
                    logger.info(f"[OpenJarvis] Stopped trace: {trace_id}. Telemetry -> Duration: {duration:.2f}s, FLOPs: {total_flops:.2e}, Energy: {total_energy:.2f}J")
                    self._current_trace_id = None
                    return summary
        except Exception as e:
            logger.error(f"[OpenJarvis] Failed to finalize trace: {e}")

        self._current_trace_id = None
        return None

    def get_trace_history(self) -> List[Dict[str, Any]]:
        """Retrieve all recorded traces in reverse chronological order."""
        traces = []
        try:
            with sqlite3.connect(self.db_path) as conn:
                conn.row_factory = sqlite3.Row
                cursor = conn.cursor()
                cursor.execute("SELECT * FROM traces ORDER BY created_at DESC")
                for row in cursor.fetchall():
                    traces.append(dict(row))
        except Exception as e:
            logger.error(f"[OpenJarvis] Failed to fetch trace history: {e}")
        return traces

    def get_events(self, trace_id: str) -> List[Dict[str, Any]]:
        """Retrieve all events recorded for a specific trace ID."""
        events = []
        try:
            with sqlite3.connect(self.db_path) as conn:
                conn.row_factory = sqlite3.Row
                cursor = conn.cursor()
                cursor.execute("SELECT * FROM trace_events WHERE trace_id = ? ORDER BY timestamp ASC", (trace_id,))
                for row in cursor.fetchall():
                    event_dict = dict(row)
                    if event_dict.get("details"):
                        try:
                            event_dict["details"] = json.loads(event_dict["details"])
                        except Exception:
                            pass
                    events.append(event_dict)
        except Exception as e:
            logger.error(f"[OpenJarvis] Failed to fetch trace events: {e}")
        return events

    def estimate_flops(self, model_name: str, input_tokens: int, output_tokens: int) -> float:
        """
        Estimate FLOPs consumed by local model inference.
        Formula: FLOPs ≈ 2 * parameter_count * (input_tokens + output_tokens)
        """
        model_lower = model_name.lower()
        # Default parameter count guess (7 Billion if unknown)
        params = 7.0 * 1e9

        if "1.5b" in model_lower:
            params = 1.5 * 1e9
        elif "8b" in model_lower or "minicpm" in model_lower:
            params = 8.0 * 1e9
        elif "7b" in model_lower or "tars" in model_lower:
            params = 7.0 * 1e9
        elif "14b" in model_lower:
            params = 14.0 * 1e9
        elif "32b" in model_lower:
            params = 32.0 * 1e9
        elif "70b" in model_lower:
            params = 70.0 * 1e9

        total_tokens = input_tokens + output_tokens
        flops = 2.0 * params * total_tokens
        return flops

    def estimate_energy(self, duration: float, gpu_active: bool = False) -> float:
        """
        Estimate energy consumption in Joules.
        Formula: Energy (Joules) = Power (Watts) * Duration (seconds)
        """
        cpu_power = 35.0  # standard CPU wattage
        gpu_power = 0.0

        if gpu_active:
            # Query nvidia-smi power draw if available
            gpu_power_smi = self._get_nvidia_power_draw()
            if gpu_power_smi is not None:
                gpu_power = gpu_power_smi
            else:
                gpu_power = 180.0  # fallback active GPU wattage
        else:
            # Idle GPU draw
            gpu_power = 15.0

        total_power = cpu_power + gpu_power
        energy = total_power * duration
        return energy

    def _get_nvidia_power_draw(self) -> Optional[float]:
        """Fetch current GPU power draw via nvidia-smi command."""
        try:
            cmd = ["nvidia-smi", "--query-gpu=power.draw", "--format=csv,noheader,nounits"]
            result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, timeout=2)
            if result.returncode == 0:
                return float(result.stdout.strip())
        except Exception:
            pass
        return None

    def _get_device_info(self) -> Dict[str, Any]:
        """Gather device specifications for trace metadata context."""
        import platform
        info = {
            "os": platform.system(),
            "os_release": platform.release(),
            "machine": platform.machine(),
            "processor": platform.processor(),
        }
        try:
            import psutil
            info["ram_gb"] = round(psutil.virtual_memory().total / (1024**3), 1)
        except ImportError:
            pass
        return info

    def autogenerate_script(self, trace_id: str) -> str:
        """
        Analyze a trace history to autogenerate an executable Python script
        using PyAutoGUI and OS operations.
        """
        events = self.get_events(trace_id)
        if not events:
            return "# No events found in trace to generate script."

        script_lines = [
            "#!/usr/bin/env python3",
            "\"\"\"",
            "Autogenerated automation script created by LADA OpenJarvis Loop.",
            f"Generated At: {datetime.now().isoformat()}",
            f"Trace ID: {trace_id}",
            "\"\"\"",
            "import time",
            "import pyautogui",
            "",
            "# Safety settings for pyautogui",
            "pyautogui.FAILSAFE = True",
            "pyautogui.PAUSE = 0.5",
            "",
            "def run_automation():",
            "    print(\"Starting automation task...\")",
            "    time.sleep(2.0)  # Initial switch delay"
        ]

        prev_timestamp = 0.0

        for event in events:
            event_type = event.get("event_type", "")
            timestamp = event.get("timestamp", 0.0)
            details = event.get("details", {})
            if isinstance(details, str):
                try:
                    details = json.loads(details)
                except Exception:
                    details = {}

            # Delay to preserve human cadence
            delay = timestamp - prev_timestamp
            if delay > 0.1:
                # Cap extremely long pauses in script
                actual_delay = min(delay, 3.0)
                script_lines.append(f"    time.sleep({actual_delay:.2f})")
            prev_timestamp = timestamp

            if event_type == "click":
                x = details.get("x", 0)
                y = details.get("y", 0)
                button = details.get("button", "Button.left")
                py_button = "left"
                if "right" in button.lower():
                    py_button = "right"
                elif "middle" in button.lower():
                    py_button = "middle"
                script_lines.append(f"    pyautogui.click({x}, {y}, button='{py_button}')")

            elif event_type == "type":
                text = details.get("text", "")
                # Escape quotes
                safe_text = text.replace("'", "\\'").replace("\n", "\\n")
                script_lines.append(f"    pyautogui.write('{safe_text}', interval=0.05)")

            elif event_type == "key":
                key = details.get("key", "")
                # Map standard keys
                py_key = key.lower()
                script_lines.append(f"    pyautogui.press('{py_key}')")

            elif event_type == "scroll":
                dy = details.get("dy", 0)
                scroll_amount = int(dy * 120)
                script_lines.append(f"    pyautogui.scroll({scroll_amount})")

            elif event_type == "open_url":
                url = details.get("url", "")
                script_lines.append(f"    # Open URL: {url}")
                script_lines.append("    import webbrowser")
                script_lines.append(f"    webbrowser.open('{url}')")

        script_lines.append("")
        script_lines.append("if __name__ == '__main__':")
        script_lines.append("    run_automation()")
        script_lines.append("")

        return "\n".join(script_lines)
