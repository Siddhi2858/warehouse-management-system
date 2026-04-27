@echo off
echo ============================================
echo   WMS v3.0 - C++ HYBRID ENGINE EDITION
echo   Building and Starting System...
echo ============================================
echo.

:: 1. Compile C++ Engine
echo [1/3] Compiling C++ Core Engine...
call compile_engine.bat
if %errorlevel% neq 0 (
    echo [X] C++ Compilation Failed! Check g++ installation.
    pause
    exit /b %errorlevel%
)

:: 2. Start Backend
echo [2/3] Starting Backend (Port 3001)...
start "WMS Backend" cmd /k "cd /d "%~dp0backend" && node server.js"

timeout /t 2 /nobreak >nul

:: 3. Start Frontend
echo [3/3] Starting Frontend (Port 5173)...
start "WMS Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo ============================================
echo   System is Online!
echo   Frontend: http://localhost:5173
echo   C++ Engine: READY
echo ============================================
echo.

start http://localhost:5173
