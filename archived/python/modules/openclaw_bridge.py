import os
import sys
import logging
import asyncio
import threading
import time
import subprocess
from pathlib import Path
from typing import Dict, Any, Optional

logger = logging.getLogger(__name__)

try:
    import psutil
    PSUTIL_OK = True
except ImportError:
    PSUTIL_OK = False

class OpenClawBridge:
    """
    OpenClaw remote control and notification bridge for LADA.
    
    Listens for remote inputs from channels (Discord, Slack, WhatsApp, Telegram),
    runs system health monitoring tasks, and pushes alerts to active channels.
    """
    
    def __init__(self, message_router=None, core=None):
        self.router = message_router
        self.core = core
        self.monitoring = False
        self._monitor_thread = None
        self._stop_event = threading.Event()
        
        # System alert thresholds
        self.battery_low_threshold = 20  # percentage
        self.gpu_temp_threshold = 85     # Celsius
        self.cpu_usage_threshold = 90     # percentage
        
        # Default recipient channels (can be configured in .env)
        self.alert_channels = {}
        
        # Load alert configurations from environment
        self._load_alert_channels()
        
    def _load_alert_channels(self):
        """Load platform channels alert destinations from environment."""
        for platform in ["telegram", "discord", "slack", "whatsapp"]:
            chat_id = os.getenv(f"{platform.upper()}_ALERT_CHAT_ID", "").strip()
            if chat_id:
                self.alert_channels[platform] = chat_id
                logger.info(f"[OpenClawBridge] Registered alert channel: {platform} -> {chat_id}")

    def start_monitoring(self):
        """Start the background system health monitor."""
        if self.monitoring:
            return
            
        self.monitoring = True
        self._stop_event.clear()
        
        self._monitor_thread = threading.Thread(target=self._monitor_loop, daemon=True)
        self._monitor_thread.start()
        logger.info("[OpenClawBridge] Background system health monitoring started.")
        
    def stop_monitoring(self):
        """Stop the background system health monitor."""
        if not self.monitoring:
            return
            
        self.monitoring = False
        self._stop_event.set()
        if self._monitor_thread:
            self._monitor_thread.join(timeout=3)
            self._monitor_thread = None
        logger.info("[OpenClawBridge] Background system health monitoring stopped.")
        
    def _monitor_loop(self):
        """Sync thread runner that starts the asyncio event loop for monitoring tasks."""
        try:
            loop = asyncio.new_event_loop()
            asyncio.set_event_loop(loop)
            loop.run_until_complete(self._async_monitor_loop())
            loop.close()
        except Exception as e:
            logger.error(f"[OpenClawBridge] Monitor thread crashed: {e}")
        
    async def _async_monitor_loop(self):
        """Continually checks system metrics and triggers alerts when threshold is crossed."""
        while not self._stop_event.is_set():
            alerts = []
            
            # Check CPU Usage
            if PSUTIL_OK:
                cpu_percent = psutil.cpu_percent(interval=1)
                if cpu_percent > self.cpu_usage_threshold:
                    alerts.append(f"⚠️ High CPU Usage Alert: {cpu_percent}%")
                    
            # Check Battery Level
            if PSUTIL_OK:
                battery = psutil.sensors_battery()
                if battery and not battery.power_plugged and battery.percent < self.battery_low_threshold:
                    alerts.append(f"🔌 Low Battery Alert: {battery.percent}% (unplugged)")
                    
            # Check GPU Temperature (Nvidia GPU)
            gpu_temp = self._get_nvidia_gpu_temp()
            if gpu_temp and gpu_temp > self.gpu_temp_threshold:
                alerts.append(f"🔥 High GPU Temperature Alert: {gpu_temp}°C")
                
            # If any alert is generated, broadcast to channels
            if alerts and self.router:
                message = "[LADA System Alert]\n" + "\n".join(alerts)
                logger.warning(f"[OpenClawBridge] Triggering active alerts: {alerts}")
                await self.router.broadcast(message, self.alert_channels)
                
            # Wait for 60 seconds before next check (poll stop_event every second)
            for _ in range(60):
                if self._stop_event.is_set():
                    break
                await asyncio.sleep(1)

    def _get_nvidia_gpu_temp(self) -> Optional[int]:
        """Query GPU temperature using nvidia-smi tool."""
        try:
            cmd = ["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader,nounits"]
            result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, timeout=2)
            if result.returncode == 0:
                temp_str = result.stdout.strip()
                return int(temp_str)
        except Exception:
            pass
        return None
