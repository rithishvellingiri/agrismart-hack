@echo off
echo Starting AgriSmart Personalized Farming Strategy Engine...

echo [1/3] Starting ML Service...
start cmd /k "cd ml-service && python main.py"

echo [2/3] Starting Backend Server...
start cmd /k "cd server && npm run dev"

echo [3/3] Starting Frontend Client...
start cmd /k "cd client && npm run dev"

echo.
echo All services are starting in separate windows.
echo Please wait for the ML service to show "Uvicorn running on http://127.0.0.1:8000"
echo and the Backend to show "Connected to MongoDB".
echo.
echo Once started, visit http://localhost:5173 (or the port shown in the client window).
pause
