"""Start backend and frontend with a single command: python run.py"""
import subprocess
import sys
import os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

backend = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "backend.main:app", "--reload", "--port", "8000"],
)
frontend = subprocess.Popen(
    [sys.executable, "-m", "streamlit", "run", "frontend/app.py", "--server.port", "8501"],
)

print("Backend:  http://localhost:8000")
print("Frontend: http://localhost:8501")
print("API docs: http://localhost:8000/docs")
print("\nPress Ctrl+C to stop.\n")

try:
    backend.wait()
except KeyboardInterrupt:
    backend.terminate()
    frontend.terminate()
