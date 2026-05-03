@echo off
echo Starting GuardianPulse AI...

:: Start Backend
start cmd /k "cd backend && node server.js"

:: Start ML API
start cmd /k "cd ml-api && python app.py"

:: Start Frontend
start cmd /k "cd frontend && npm run dev"

echo All services are starting in separate windows.
echo Frontend: http://localhost:5173
echo Backend: http://localhost:8000
echo ML API: http://localhost:5000
pause
