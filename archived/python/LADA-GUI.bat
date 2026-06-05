@echo off
setlocal
cd /d "%~dp0"

set "PY=%~dp0jarvis_env\Scripts\python.exe"

REM Launch LADA Browser Shell via main.py gui
if exist "%PY%" (
    start "LADA Browser" "%PY%" main.py gui
) else (
    echo [LADA] Python not found in jarvis_env
    echo [LADA] Please run: python -m venv jarvis_env
    pause
    exit /b 1
)

exit /b 0
