import httpx
import time
import asyncio

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

TEST_PROMPT = "Review this code for a race condition:\n\ncount = 0\ndef increment():\n    global count\n    count += 1\n\nHow do I fix it in Python?"

async def test_model(model_name, description):
    print(f"\n{'='*60}")
    print(f"▶ Test: {description}")
    print(f"▶ Model: {model_name}")
    print(f"{'='*60}")
    
    payload = {
        "model": model_name,
        "prompt": TEST_PROMPT,
        "stream": False,
        "options": {
            "temperature": 0.1
        }
    }
    
    start_time = time.time()
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(OLLAMA_URL, json=payload, timeout=60.0)
            response.raise_for_status()
            data = response.json()
            
        end_time = time.time()
        elapsed = end_time - start_time
        
        print("\n[OUTPUT]")
        print(data.get("response", "").strip()[:500] + "..." if len(data.get("response", "")) > 500 else data.get("response", "").strip())
        
        print(f"\n[METRICS]")
        print(f"Time Taken: {elapsed:.2f} seconds")
        print(f"Eval Count: {data.get('eval_count', 0)} tokens")
        if data.get('eval_count') and elapsed > 0:
            print(f"Speed: {data['eval_count']/elapsed:.2f} tokens/sec")
            
    except Exception as e:
        print(f"[ERROR] {e}")

async def main():
    print("Starting Model Comparison: Tuned vs Default...")
    
    # Test tuned models
    await test_model("lada-coder", "Tuned Lada-Coder (qwen2.5-coder:7b-instruct-q4_K_M with tuning)")
    await test_model("lada-vision", "Tuned Lada-Vision (qwen3-vl:latest with tuning)") 
    await test_model("lada-control", "Tuned Lada-Control (UI-TARS with tuning)")
    
    # Test default/base models for comparison
    await test_model("qwen2.5-coder:7b-instruct-q4_K_M", "Default Qwen2.5-Coder 7B")
    await test_model("qwen3-vl:latest", "Default Qwen3-VL 8B")
    # Note: UI-TARS might not be available as a default, so we'll skip or use alternative

if __name__ == "__main__":
    asyncio.run(main())
