@echo off
echo ========================================
echo VendoSmart Assignment Setup
echo ========================================
echo.

echo [1/3] Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo Error: npm install failed
    exit /b 1
)

echo.
echo [2/3] Installation complete!
echo.
echo [3/3] Starting development server...
echo.
call npm run dev
