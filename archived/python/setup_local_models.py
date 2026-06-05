import os
import subprocess
from pathlib import Path

def setup_models():
    base_dir = Path(__file__).parent / "local model update"
    
    models = {
        "lada-coder": "Lada-Coder.Modelfile",
        "lada-vision": "Lada-Vision.Modelfile",
        "lada-control": "Lada-Control.Modelfile"
    }

    print("Pulling required base models first...")
    try:
        subprocess.run(["ollama", "pull", "qwen2.5-coder:7b-instruct-q4_K_M"], check=True)
        subprocess.run(["ollama", "pull", "qwen3-vl:latest"], check=True)
        # UI Tars needs a huggingface pull depending on how ollama handles hf.co pulls. 
        # But we'll let Ollama handle it if it supports it, or use the standard command.
        
        # Download the VS Code Autocomplete model
        print("Pulling autocomplete model...")
        subprocess.run(["ollama", "pull", "qwen2.5-coder:1.5b"], check=True)

        for name, filename in models.items():
            filepath = base_dir / filename
            if not filepath.exists():
                print(f"Warning: {filepath} not found. Skipping {name}")
                continue
            
            print(f"Creating local model {name} from {filename}...")
            cmd = ["ollama", "create", name, "-f", str(filepath)]
            subprocess.run(cmd, check=True)
        
        print("All local models set up successfully.")
    except Exception as e:
        print(f"Failed to initialize local models: {e}")

if __name__ == "__main__":
    setup_models()
