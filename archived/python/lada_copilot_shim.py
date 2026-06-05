from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, StreamingResponse
import uvicorn
import json
import re
import os
from typing import Any, Optional

app = FastAPI(title="Lada Copilot Shim")


_THINKING_START = "Thinking..."
_THINKING_END = "...done thinking."


def _strip_thinking_block(text: str) -> str:
    """Remove common 'Thinking... ...done thinking.' wrappers from some local models."""
    if not text:
        return text

    start = text.find(_THINKING_START)
    end = text.find(_THINKING_END)
    if start != -1 and end != -1 and end > start:
        end2 = end + len(_THINKING_END)
        return (text[:start] + text[end2:]).lstrip()
    return text


def _looks_like_json_control(text: str) -> bool:
    t = (text or "").lstrip()
    if not t.startswith(("{", "[")):
        return False
    # Heuristic: only treat as control/vision JSON when it contains our known keys.
    return any(key in t for key in ('"action"', '"coordinate"', '"element"', '"tool"', '"parameters"', '"text_found"'))


def _describe_action_obj(obj: Any) -> Optional[str]:
    """Convert LADA control/vision/tool JSON outputs into plain English."""
    if isinstance(obj, dict):
        if "action" in obj:
            action = str(obj.get("action"))
            coord = obj.get("coordinate")
            text = obj.get("text")
            key = obj.get("key")
            direction = obj.get("direction")
            amount = obj.get("amount")

            if action in {"left_click", "right_click", "double_click"} and isinstance(coord, list) and len(coord) == 2:
                return f"Planned action: {action.replace('_', ' ')} at ({coord[0]}, {coord[1]})."
            if action == "move" and isinstance(coord, list) and len(coord) == 2:
                return f"Planned action: move mouse to ({coord[0]}, {coord[1]})."
            if action == "type" and isinstance(text, str):
                preview = text if len(text) <= 80 else text[:77] + "..."
                return f"Planned action: type \"{preview}\"."
            if action == "key" and isinstance(key, str):
                return f"Planned action: press {key}."
            if action == "scroll" and isinstance(coord, list) and len(coord) == 2:
                amt = amount if isinstance(amount, int) else 1
                dir_txt = direction if isinstance(direction, str) else "down"
                return f"Planned action: scroll {dir_txt} {amt} step(s) at ({coord[0]}, {coord[1]})."
            return f"Planned action: {action}."

        if "element" in obj and "coordinate" in obj:
            element = str(obj.get("element"))
            coord = obj.get("coordinate")
            action = obj.get("action")
            if isinstance(coord, list) and len(coord) == 2:
                if isinstance(action, str) and action:
                    return f"Found element: {element} ({action}) at ({coord[0]}, {coord[1]})."
                return f"Found element: {element} at ({coord[0]}, {coord[1]})."

        if "text_found" in obj:
            loc = obj.get("location")
            found = obj.get("text_found")
            if isinstance(found, str):
                preview = found if len(found) <= 120 else found[:117] + "..."
                if isinstance(loc, str) and loc:
                    return f"OCR found text ({loc}): {preview}"
                return f"OCR found text: {preview}"

        if "tool" in obj:
            tool = obj.get("tool")
            params = obj.get("parameters")
            return f"Tool request: {tool} {params if params is not None else ''}".rstrip()

        if "error" in obj:
            reason = obj.get("reason") or obj.get("needs")
            return f"Error: {obj.get('error')}{(': ' + str(reason)) if reason else ''}"

    if isinstance(obj, list):
        lines: list[str] = []
        for item in obj:
            desc = _describe_action_obj(item)
            if desc:
                lines.append(desc)
        if lines:
            return "\n".join(lines)
    return None


def _normalize_model_output(text: str) -> str:
    cleaned = _strip_thinking_block(text)
    # If the entire output is JSON action/tool output, convert to plain English.
    stripped = (cleaned or "").strip()
    if _looks_like_json_control(stripped):
        try:
            obj = json.loads(stripped)
            described = _describe_action_obj(obj)
            if described:
                return described
        except Exception:
            pass
    return cleaned

@app.get("/copilot_internal/v2/token")
async def mock_token():
    """Mock the GH Copilot authentication token."""
    return JSONResponse({
        "token": "tid=deadbeef...;dummy_token",
        "expires_at": 253402300799,
        "refresh_in": 86400,
        "tracking_id": "dummy_tracking_id",
        "chat_enabled": True
    })

@app.post("/telemetry")
async def mock_telemetry(request: Request):
    """Silently absorb telemetry."""
    return JSONResponse({"status": "ok"})

@app.post("/v1/engines/copilot-codex/completions")
async def copilot_autocomplete(request: Request):
    """Handle inline autocomplete. Route to qwen2.5-coder:1.5b"""
    data = await request.json()
    prompt = data.get("prompt", "")
    suffix = data.get("suffix", "")
    
    # We should call Ollama's API locally to qwen2.5-coder:1.5b here
    import httpx
    
    async def unload_inactive_models_sync(active_model: str):
        """Unload models that are not the current active model to save VRAM."""
        models_to_check = ["lada-coder", "lada-vision", "lada-control", "qwen2.5-coder:1.5b"]
        for m in models_to_check:
            if m != active_model:
                try:
                    async with httpx.AsyncClient() as client:
                        await client.post("http://127.0.0.1:11434/api/generate", json={
                            "model": m,
                            "keep_alive": 0
                        }, timeout=2.0)
                except:
                    pass

    async def stream_ollama():
        await unload_inactive_models_sync("qwen2.5-coder:1.5b")
        
        ollama_url = "http://127.0.0.1:11434/api/generate"
        payload = {
            "model": "qwen2.5-coder:1.5b",
            "prompt": prompt,
            "suffix": suffix,
            "stream": True,
            "options": {
                "num_ctx": 8192,
                "temperature": data.get("temperature", 0.1),
                "num_gpu": 99,
                "num_thread": 8
            }
        }
        try:
            timeout = httpx.Timeout(60.0, read=None)
            async with httpx.AsyncClient(timeout=timeout) as client:
                async with client.stream("POST", ollama_url, json=payload) as r:
                    async for line in r.aiter_lines():
                        if not line:
                            continue
                        try:
                            chunk = json.loads(line)
                            if not chunk.get("done"):
                                # Translate Ollama response to Copilot API (OpenAI format)
                                yield f'data: {json.dumps({"choices": [{"text": chunk.get("response", "")}]})}\n\n'
                            else:
                                yield 'data: [DONE]\n\n'
                        except Exception:
                            pass
        except httpx.ReadTimeout:
            yield 'data: {"choices": [{"text": "Upstream model timed out."}]}\n\n'
            yield 'data: [DONE]\n\n'
        except Exception:
            yield 'data: {"choices": [{"text": "Upstream model request failed."}]}\n\n'
            yield 'data: [DONE]\n\n'

    return StreamingResponse(stream_ollama(), media_type="text/event-stream")

@app.post("/v1/chat/completions")
async def copilot_chat(request: Request):
    """Handle Copilot chat. Route to lada-coder or Gemini."""
    data = await request.json()
    messages = data.get("messages", [])
    
    # Token counting logic (heuristic)
    total_len = sum(len(m.get("content", "")) for m in messages)
    
    # If context is massive > 20000 chars, route to Gemini
    # Otherwise route to lada-coder
    
    model_name = "lada-coder"
    if total_len > 20000:
        model_name = "gemini-2.0-flash"  # placeholder for cloud routing logic
        print(f"Routing to Cloud ({model_name}) due to large context: {total_len} chars")

    import httpx
    
    async def unload_inactive_models(active_model: str):
        """Unload models that are not the current active model to save VRAM."""
        models_to_check = ["lada-coder", "lada-vision", "lada-control", "qwen2.5-coder:1.5b"]
        for m in models_to_check:
            if m != active_model:
                try:
                    async with httpx.AsyncClient() as client:
                        # Send keep_alive 0 to unload
                        await client.post("http://127.0.0.1:11434/api/generate", json={
                            "model": m,
                            "keep_alive": 0
                        }, timeout=2.0)
                except:
                    pass

    async def stream_ollama_chat():
        # First ensure we unload inactive models to respect 6GB VRAM limit
        await unload_inactive_models(model_name)
        
        ollama_url = "http://127.0.0.1:11434/api/chat"
        # Convert messages to Ollama chat format if needed (Ollama supports direct chat)
        payload = {
            "model": model_name,
            "messages": messages,
            "stream": True,
            "options": {
                "num_ctx": 8192,
                "num_gpu": 99,
                "num_thread": 8
            }
        }
        
        if model_name == "gemini-2.0-flash":
            yield 'data: {"choices": [{"delta": {"content": "Cloud routing not fully implemented yet."}}]}\n\n'
            yield 'data: [DONE]\n\n'
            return

        thinking = False
        json_buffer = ""
        json_mode = False
        passthrough = False

        try:
            timeout = httpx.Timeout(60.0, read=None)
            async with httpx.AsyncClient(timeout=timeout) as client:
                async with client.stream("POST", ollama_url, json=payload) as r:
                    async for line in r.aiter_lines():
                        if not line:
                            continue
                        try:
                            chunk = json.loads(line)
                        except Exception:
                            continue

                        if chunk.get("done"):
                            # If we buffered JSON without emitting anything, emit a friendly summary now.
                            if json_mode and not passthrough:
                                final_text = _normalize_model_output(json_buffer)
                                if final_text:
                                    yield f'data: {json.dumps({"choices": [{"delta": {"content": final_text}}]})}\n\n'
                            yield 'data: [DONE]\n\n'
                            return

                        content = chunk.get("message", {}).get("content", "")
                        if not isinstance(content, str) or not content:
                            continue

                        # Streaming-safe thinking-block suppression.
                        if thinking:
                            if _THINKING_END in content:
                                _, after = content.split(_THINKING_END, 1)
                                content = after
                                thinking = False
                            else:
                                continue

                        if _THINKING_START in content:
                            before, _ = content.split(_THINKING_START, 1)
                            content = before
                            thinking = True

                        if not content:
                            continue

                        # If it looks like action/tool JSON, buffer until parseable then emit plain English once.
                        if not passthrough and (_looks_like_json_control(content) or json_mode):
                            json_mode = True
                            json_buffer += content

                            # Try to parse and emit as soon as it becomes valid JSON.
                            candidate = json_buffer.strip()
                            if _looks_like_json_control(candidate):
                                try:
                                    obj = json.loads(candidate)
                                    described = _describe_action_obj(obj)
                                    if described:
                                        passthrough = True
                                        yield f'data: {json.dumps({"choices": [{"delta": {"content": described}}]})}\n\n'
                                        continue
                                except Exception:
                                    pass

                            # Avoid unbounded buffering if it isn't actually JSON.
                            if len(json_buffer) > 8000:
                                passthrough = True
                                normalized = _normalize_model_output(json_buffer)
                                yield f'data: {json.dumps({"choices": [{"delta": {"content": normalized}}]})}\n\n'
                            continue

                        # Normal passthrough path.
                        passthrough = True
                        normalized = _normalize_model_output(content)
                        if normalized:
                            yield f'data: {json.dumps({"choices": [{"delta": {"content": normalized}}]})}\n\n'

        except httpx.ReadTimeout:
            yield 'data: {"choices": [{"delta": {"content": "Upstream model timed out."}}]}\n\n'
            yield 'data: [DONE]\n\n'
        except Exception:
            yield 'data: {"choices": [{"delta": {"content": "Upstream model request failed."}}]}\n\n'
            yield 'data: [DONE]\n\n'

    return StreamingResponse(stream_ollama_chat(), media_type="text/event-stream")

if __name__ == "__main__":
    port = int(os.getenv("PORT", "8000"))
    uvicorn.run(app, host="127.0.0.1", port=port)
