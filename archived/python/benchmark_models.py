import httpx
import time
import asyncio
import json

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

TEST_CASES = [
    {
        "name": "Autocomplete / Code Generation",
        "model": "qwen2.5-coder:1.5b",
        "prompt": "def fibonacci(n):\n    \"\"\"Return the nth Fibonacci number.\"\"\"\n",
        "description": "Tests how quickly and accurately the small model completes boilerplate code."
    },
    {
        "name": "Complex Reasoning / Bug Fixing",
        "model": "lada-coder",
        "prompt": "Review this code for a race condition:\n\ncount = 0\ndef increment():\n    global count\n    count += 1\n\nHow do I fix it in Python?",
        "description": "Tests the 7B fine-tuned model for logic and explanation quality."
    },
    {
        "name": "Architecture / System Design",
        "model": "lada-coder",
        "prompt": "Design a high-level architecture for a scalable real-time chat application. Briefly explain the components.",
        "description": "Tests the 7B fine-tuned model for broader software engineering knowledge."
    }
]

async def test_model(client, tc):
    print(f"\n{'='*60}\n▶ Test: {tc['name']}\n▶ Model: {tc['model']}\n▶ Description: {tc['description']}\n{'-'*60}")
    
    payload = {
        "model": tc["model"],
        "prompt": tc["prompt"],
        "stream": False,
        "options": {
            "temperature": 0.1
        }
    }
    
    start_time = time.time()
    try:
        response = await client.post(OLLAMA_URL, json=payload, timeout=60.0)
        response.raise_for_status()
        data = response.json()
        
        end_time = time.time()
        elapsed = end_time - start_time
        
        print("\n[OUTPUT]")
        print(data.get("response", "").strip())
        print(f"\n[METRICS]")
        print(f"Time Taken: {elapsed:.2f} seconds")
        print(f"Eval Count: {data.get('eval_count', 0)} tokens")
        if data.get('eval_count') and elapsed > 0:
            print(f"Speed: {data['eval_count']/elapsed:.2f} tokens/sec")
            
    except httpx.ConnectError:
        print("[ERROR] Could not connect to Ollama. Is it running on port 11434?")
    except httpx.ReadTimeout:
        print("[ERROR] Request timed out. The model might be too large or still loading.")
    except Exception as e:
        print(f"[ERROR] An unexpected error occurred: {e}")

async def main():
    print("Starting Model Quality & Performance Benchmark...")
    async with httpx.AsyncClient() as client:
        # Pre-warm check
        try:
            await client.get("http://127.0.0.1:11434/")
        except httpx.ConnectError:
            print("ERROR: Ollama doesn't seem to be running locally on http://127.0.0.1:11434")
            return

        for tc in TEST_CASES:
            await test_model(client, tc)

if __name__ == "__main__":
    asyncio.run(main())
