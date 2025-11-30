# PowerShell script to start all services
# Usage: .\start-services.ps1

Write-Host "Starting MoneyFlow Services..." -ForegroundColor Green

# Start Auth Service
Write-Host "Starting Auth Service..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/auth-service; npm start"

Start-Sleep -Seconds 2

# Start Expense Service
Write-Host "Starting Expense Service..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/expense-service; npm start"

Start-Sleep -Seconds 2

# Start User Service
Write-Host "Starting User Service..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd services/user-service; npm start"

Start-Sleep -Seconds 2

# Start API Gateway
Write-Host "Starting API Gateway..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd api-gateway; npm start"

Write-Host "All services started!" -ForegroundColor Green
Write-Host "Auth Service: http://localhost:3001" -ForegroundColor Cyan
Write-Host "Expense Service: http://localhost:3002" -ForegroundColor Cyan
Write-Host "User Service: http://localhost:3003" -ForegroundColor Cyan
Write-Host "API Gateway: http://localhost:3000" -ForegroundColor Cyan

