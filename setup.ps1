# Simba Marketplace - Quick Setup Script for Windows
Write-Host "🚀 Simba Marketplace - Quick Setup" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "server") -or -not (Test-Path "client")) {
    Write-Host "❌ Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

try {
    Write-Host "📁 Checking project structure..." -ForegroundColor Yellow
    
    if (-not (Test-Path "server/package.json")) {
        Write-Host "❌ Server package.json not found" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "✅ Project structure looks good" -ForegroundColor Green
    Write-Host ""

    # Setup server
    Write-Host "📦 Setting up server..." -ForegroundColor Yellow
    Set-Location server
    
    Write-Host "Installing server dependencies..." -ForegroundColor Yellow
    npm install
    
    Write-Host "🗄️ Setting up database..." -ForegroundColor Yellow
    npm run db:generate
    npm run db:push
    
    Write-Host "🌱 Seeding database with sample data..." -ForegroundColor Yellow
    npm run db:seed
    
    Write-Host "✅ Server setup completed!" -ForegroundColor Green
    Write-Host ""
    
    # Go back to root
    Set-Location ..
    
    # Setup client
    Write-Host "📦 Setting up client..." -ForegroundColor Yellow
    Set-Location client
    
    Write-Host "Installing client dependencies..." -ForegroundColor Yellow
    npm install
    
    Write-Host "✅ Client setup completed!" -ForegroundColor Green
    Write-Host ""
    
    # Go back to root
    Set-Location ..
    
    Write-Host "🎉 Setup completed successfully!" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "📋 Next steps:" -ForegroundColor Cyan
    Write-Host "1. Start the server: cd server; npm start" -ForegroundColor White
    Write-Host "2. Start the client: cd client; npm start" -ForegroundColor White
    Write-Host "3. Open http://localhost:3000 in your browser" -ForegroundColor White
    Write-Host ""
    
    Write-Host "🔑 Test Accounts:" -ForegroundColor Cyan
    Write-Host "👤 Buyer: john.doe@example.com / password123" -ForegroundColor White
    Write-Host "🏪 Seller: alex.store@example.com / password123" -ForegroundColor White
    Write-Host "👑 Admin: admin@simba.com / admin123" -ForegroundColor White
    Write-Host ""
    
    Write-Host "📊 Sample Data Created:" -ForegroundColor Cyan
    Write-Host "👥 10 Users (5 Buyers, 4 Sellers, 1 Admin)" -ForegroundColor White
    Write-Host "📦 15 Products across different categories" -ForegroundColor White
    Write-Host "📋 10 Sample Orders with various statuses" -ForegroundColor White
    Write-Host "⭐ 15 Product Reviews" -ForegroundColor White
    Write-Host "📍 2 Sample Addresses" -ForegroundColor White
    Write-Host ""

} catch {
    Write-Host "❌ Setup failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
