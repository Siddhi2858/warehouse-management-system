@echo off
echo ============================================
echo   Compiling C++ DSA Engine...
echo ============================================
echo.

if not exist "cpp_engine\bin" mkdir "cpp_engine\bin"

:: Compile with C++17 support
g++ -std=c++17 -I cpp_engine/include cpp_engine/main.cpp -o cpp_engine/bin/wms_engine.exe

if %errorlevel% neq 0 (
    echo [X] Compilation Failed!
    exit /b 1
)

echo [OK] Engine compiled successfully.
:: No pause here so the main script can continue
exit /b 0
