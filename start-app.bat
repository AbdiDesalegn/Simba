@echo off
echo 🚀 Starting Simba Marketplace Application
echo =========================================
echo.

echo 📦 Starting Backend Server...
start "Backend Server" cmd /k "cd server && npm start"

echo ⏳ Waiting 3 seconds for server to start...
timeout /t 3 /nobreak >nul

echo 📦 Starting Frontend Client...
start "Frontend Client" cmd /k "cd client && npm start"

echo ✅ Both servers are starting!
echo.
echo 🌐 Application URLs:
echo Backend API: http://localhost:5000
echo Frontend App: http://localhost:3000
echo.
echo 🔑 Test Accounts:
echo Buyer: buyer1@example.com / password123
echo Seller: seller1@example.com / password123
echo Admin: admin@simba.com / password123
echo.
echo 📋 Available Products:
echo • iPhone 15 Pro Max - 125,000 ETB
echo • Samsung Galaxy S24 Ultra - 115,000 ETB
echo • MacBook Air M3 - 180,000 ETB
echo • And 11 more products...
echo.
echo 🎉 Ready to test your marketplace!
echo.
pause
