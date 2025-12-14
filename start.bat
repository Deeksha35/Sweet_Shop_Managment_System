@echo off
REM Sweet Shop Management System - Windows Startup Script

echo.
echo ============================================
echo   ^>^> Sweet Shop Management System ^<^<
echo ============================================
echo.

REM Check if MongoDB is in PATH
where mongod >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: MongoDB not found in PATH
    echo Please ensure MongoDB is installed and running
    echo You can download it from: https://www.mongodb.com/try/download/community
    echo.
    pause
)

REM Start Backend
echo.
echo Starting Backend Server...
cd backend
if not exist "node_modules\" (
    echo Installing backend dependencies...
    call npm install
)

echo Seeding database with sample data...
call npm run seed

echo.
echo Starting backend on port 5000...
start cmd /k npm run dev
timeout /t 3

REM Start Frontend
cd ..
cd frontend
if not exist "node_modules\" (
    echo Installing frontend dependencies...
    call npm install
)

echo.
echo Starting frontend on port 3000...
start cmd /k npm start

cd ..

REM Show credentials and info
echo.
echo ============================================
echo ^> Services Starting...
echo ============================================
echo.
echo Frontend:  http://localhost:3000
echo Backend:   http://localhost:5000
echo.
echo ^>^> Admin Credentials ^<^<
echo Email: admin@sweetshop.com
echo Password: admin123456
echo.
echo ^>^> Customer Credentials ^<^<
echo Email: customer@sweetshop.com
echo Password: customer123456
echo.
echo ============================================
echo Two command windows will open:
echo 1. Backend server (Port 5000)
echo 2. Frontend server (Port 3000)
echo.
echo Press Ctrl+C in each window to stop the servers
echo ============================================
echo.
pause
