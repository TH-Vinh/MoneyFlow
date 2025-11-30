# PowerShell script to seed all demo data
# Usage: .\seed-all.ps1

Write-Host "Seeding demo data for MoneyFlow..." -ForegroundColor Green

# Seed Auth Service
Write-Host "`nSeeding Auth Service..." -ForegroundColor Yellow
cd services/auth-service
npm run seed
cd ../..

# Seed Expense Service
Write-Host "`nSeeding Expense Service..." -ForegroundColor Yellow
cd services/expense-service
npm run seed
cd ../..

# Seed User Service
Write-Host "`nSeeding User Service..." -ForegroundColor Yellow
cd services/user-service
npm run seed
cd ../..

Write-Host "`n✅ All demo data seeded successfully!" -ForegroundColor Green
Write-Host "`nDemo accounts:" -ForegroundColor Cyan
Write-Host "  Email: demo1@example.com, Password: password123" -ForegroundColor White
Write-Host "  Email: demo2@example.com, Password: password123" -ForegroundColor White
Write-Host "  Email: admin@moneyflow.com, Password: admin123" -ForegroundColor White

