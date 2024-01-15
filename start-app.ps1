# Simba Marketplace - Start Application Script
Write-Host "🚀 Starting Simba Marketplace Application" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "server") -or -not (Test-Path "client")) {
    Write-Host "❌ Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

try {
    Write-Host "📦 Starting Backend Server..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd server; npm start" -WindowStyle Normal
    
    Write-Host "⏳ Waiting 3 seconds for server to start..." -ForegroundColor Yellow
    Start-Sleep -Seconds 3
    
    Write-Host "📦 Starting Frontend Client..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd client; npm start" -WindowStyle Normal
    
    Write-Host "✅ Both servers are starting!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Application URLs:" -ForegroundColor Cyan
    Write-Host "Backend API: http://localhost:5000" -ForegroundColor White
    Write-Host "Frontend App: http://localhost:3000" -ForegroundColor White
    Write-Host ""
    Write-Host "🔑 Test Accounts:" -ForegroundColor Cyan
    Write-Host "Buyer: buyer1@example.com / password123" -ForegroundColor White
    Write-Host "Seller: seller1@example.com / password123" -ForegroundColor White
    Write-Host "Admin: admin@simba.com / password123" -ForegroundColor White
    Write-Host ""
    Write-Host "📋 Available Products:" -ForegroundColor Cyan
    Write-Host "• iPhone 15 Pro Max - 125,000 ETB" -ForegroundColor White
    Write-Host "• Samsung Galaxy S24 Ultra - 115,000 ETB" -ForegroundColor White
    Write-Host "• MacBook Air M3 - 180,000 ETB" -ForegroundColor White
    Write-Host "• And 11 more products..." -ForegroundColor White
    Write-Host ""
    Write-Host "🎉 Ready to test your marketplace!" -ForegroundColor Green

} catch {
    Write-Host "❌ Error starting application: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
