@echo off
echo ============================================
echo ZORAXO TECHNOLOGIES - Setup Script
echo ============================================
echo.

echo [1/3] Installing dependencies...
call npm install

echo.
echo [2/3] Checking installation...
if %errorlevel% neq 0 (
    echo Error: Installation failed!
    pause
    exit /b %errorlevel%
)

echo.
echo [3/3] Starting development server...
echo.
echo ============================================
echo Server will start at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo ============================================
echo.

call npm run dev

pause
