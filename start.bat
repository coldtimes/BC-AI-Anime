@echo off
echo ╔════════════════════════════════════════════════════════════╗
echo ║           BC-AI-Anime API Launcher                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js detected:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ ERROR: npm is not installed!
    echo.
    pause
    exit /b 1
)

echo ✓ npm detected:
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo 📦 Installing dependencies...
    echo This may take a minute on first run...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ❌ ERROR: Failed to install dependencies!
        echo.
        pause
        exit /b 1
    )
    echo.
    echo ✓ Dependencies installed successfully!
    echo.
) else (
    echo ✓ Dependencies already installed
    echo.
)

REM Run the test script
echo 🚀 Starting AI Chat Interface...
echo.
echo To exit the chat, type 'exit' or 'quit'
echo.
call npm run test

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ ERROR: Failed to start the application!
    echo.
    pause
    exit /b 1
)

pause
