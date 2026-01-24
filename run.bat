@echo off
echo Starting Nvogue Server...
start /b node server.js
echo Waiting for server to initialize...
timeout /t 2 /nobreak > nul
echo Opening website...
start http://localhost:3000
echo.
echo Server is running at http://localhost:3000
echo Close this window to stop the server.
pause
