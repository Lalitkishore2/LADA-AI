import os
import sys
import time
import logging
import threading
import urllib.request
from pathlib import Path
from typing import Optional, List, Tuple

logger = logging.getLogger(__name__)

class LocalSpeechPipeline:
    """
    Offline Neural Voice Pipeline for LADA.
    
    Provides:
    - Kokoro ONNX speech synthesis with auto-downloader fallback
    - Real-time audio playback using sounddevice
    - Speech barge-in detection (user talking interrupts LADA)
    - Fallback to pyttsx3/gTTS when local ML libraries are unavailable
    """
    
    def __init__(self):
        self.workspace_root = Path(r"c:\Users\LALITKO\Downloads\files\lada ai")
        self.model_dir = self.workspace_root / "models" / "kokoro"
        self.model_path = self.model_dir / "kokoro-v1.0.int8.onnx"
        self.voices_path = self.model_dir / "voices-v1.0.bin"
        
        self.kokoro_model = None
        self.voice_name = "af_bella"  # Default Karen-style warm voice
        self.is_speaking = False
        self.barge_in_active = False
        self._stop_playback = False
        self._playback_thread = None
        
        # Audio settings
        self.barge_in_threshold = 0.05  # RMS mic volume to trigger cut-off
        self.sample_rate = 16000
        
        self.kokoro_available = False
        self.sounddevice_available = False
        
        try:
            import kokoro_onnx
            self.kokoro_available = True
        except ImportError:
            logger.warning("[LocalSpeech] kokoro-onnx package not installed. Fallback to pyttsx3/gTTS active.")
            
        try:
            import sounddevice as sd
            import soundfile as sf
            import numpy as np
            self.sounddevice_available = True
        except ImportError:
            logger.warning("[LocalSpeech] sounddevice/soundfile not available.")
            
    def check_and_download_assets(self) -> bool:
        """Check if Kokoro ONNX assets exist, download if missing."""
        if not self.kokoro_available:
            return False
            
        if self.model_path.exists() and self.voices_path.exists():
            return True
            
        self.model_dir.mkdir(parents=True, exist_ok=True)
        
        # URLs for official weights
        model_url = "https://huggingface.co/onnx-community/Kokoro-82M-ONNX/resolve/main/onnx/model_quantized.onnx"
        voices_url = "https://huggingface.co/hexgrad/Kokoro-82M/resolve/main/voices-v1.0.bin"
        
        logger.info("[LocalSpeech] Downloading Kokoro ONNX assets (~90MB)...")
        try:
            if not self.model_path.exists():
                logger.info(f"Downloading model weight to {self.model_path}...")
                urllib.request.urlretrieve(model_url, self.model_path)
            if not self.voices_path.exists():
                logger.info(f"Downloading voice definitions to {self.voices_path}...")
                urllib.request.urlretrieve(voices_url, self.voices_path)
            logger.info("[LocalSpeech] Kokoro assets downloaded successfully!")
            return True
        except Exception as e:
            logger.error(f"[LocalSpeech] Failed to download Kokoro assets: {e}")
            return False
            
    def initialize_tts(self) -> bool:
        """Initialize Kokoro ONNX model."""
        if not self.kokoro_available:
            return False
            
        if not self.check_and_download_assets():
            return False
            
        try:
            import kokoro_onnx
            self.kokoro_model = kokoro_onnx.Kokoro(
                str(self.model_path),
                str(self.voices_path)
            )
            logger.info("[LocalSpeech] Kokoro ONNX TTS model initialized successfully.")
            return True
        except Exception as e:
            logger.error(f"[LocalSpeech] Failed to initialize Kokoro model: {e}")
            return False
            
    def speak(self, text: str, voice: Optional[str] = None) -> bool:
        """Speak text using local Kokoro model with fallback and barge-in monitoring."""
        if not text:
            return False
            
        voice = voice or self.voice_name
        self._stop_playback = False
        
        if self.kokoro_model is None:
            self.initialize_tts()
            
        if self.kokoro_model and self.sounddevice_available:
            try:
                import sounddevice as sd
                import numpy as np
                
                # Generate audio using Kokoro
                samples, sample_rate = self.kokoro_model.create(
                    text,
                    voice=voice,
                    speed=1.0,
                    lang="en-us"
                )
                
                # Play audio in a background thread to allow barge-in detection
                self._playback_thread = threading.Thread(
                    target=self._play_audio_with_barge_in,
                    args=(samples, sample_rate),
                    daemon=True
                )
                self._playback_thread.start()
                return True
            except Exception as e:
                logger.error(f"[LocalSpeech] Kokoro speak failed: {e}. Falling back...")
                
        # Fallback to system pyttsx3 or gTTS
        return self._speak_fallback(text)
        
    def _play_audio_with_barge_in(self, samples, sample_rate):
        """Play audio and monitor input microphone for barge-in."""
        import sounddevice as sd
        import numpy as np
        
        self.is_speaking = True
        self.barge_in_active = False
        
        chunk_size = int(sample_rate * 0.1)
        num_chunks = len(samples) // chunk_size
        
        mic_triggered = False
        
        try:
            play_stream = sd.OutputStream(samplerate=sample_rate, channels=1)
            play_stream.start()
            
            input_stream = sd.InputStream(samplerate=sample_rate, channels=1)
            input_stream.start()
            
            for i in range(num_chunks + 1):
                if self._stop_playback:
                    break
                    
                start_idx = i * chunk_size
                end_idx = min(len(samples), (i + 1) * chunk_size)
                if start_idx >= len(samples):
                    break
                    
                chunk = samples[start_idx:end_idx]
                play_stream.write(chunk.astype(np.float32))
                
                # Read mic input to check volume
                try:
                    mic_audio, _ = input_stream.read(1024)
                    rms = np.sqrt(np.mean(mic_audio**2))
                    if rms > self.barge_in_threshold:
                        logger.info(f"[LocalSpeech] Barge-in triggered! Mic input RMS: {rms:.4f}")
                        mic_triggered = True
                        self._stop_playback = True
                        break
                except Exception:
                    pass
                    
            play_stream.stop()
            play_stream.close()
            input_stream.stop()
            input_stream.close()
            
        except Exception as e:
            logger.warning(f"[LocalSpeech] Audio streaming error: {e}")
            try:
                sd.play(samples, sample_rate)
                sd.wait()
            except Exception:
                pass
                
        self.is_speaking = False
        self.barge_in_active = mic_triggered
        
    def stop(self):
        """Stop current speech playback immediately."""
        self._stop_playback = True
        if self.sounddevice_available:
            try:
                import sounddevice as sd
                sd.stop()
            except Exception:
                pass
                
    def _speak_fallback(self, text: str) -> bool:
        """Fallback to offline pyttsx3 or gTTS."""
        logger.info(f"[LocalSpeech] Fallback speak: {text}")
        try:
            import pyttsx3
            engine = pyttsx3.init()
            engine.say(text)
            engine.runAndWait()
            return True
        except Exception as e:
            logger.warning(f"[LocalSpeech] Fallback speak failed: {e}")
            return False
