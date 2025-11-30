# Script import đơn giản không cần mongosh/mongoimport
# Sử dụng Node.js để import

Write-Host "Importing data using Node.js..." -ForegroundColor Green
Write-Host ""

# Kiểm tra Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Kiểm tra MongoDB connection bằng Node.js
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow

$checkScript = @"
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/moneyflow_auth', {useNewUrlParser: true, useUnifiedTopology: true})
  .then(() => {
    console.log('✅ MongoDB connected');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
"@

$checkScript | Out-File -FilePath "$env:TEMP\check-mongo.js" -Encoding UTF8
node "$env:TEMP\check-mongo.js"
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Cannot connect to MongoDB" -ForegroundColor Red
    Remove-Item "$env:TEMP\check-mongo.js" -ErrorAction SilentlyContinue
    exit 1
}

Write-Host ""
Write-Host "✅ Use the Node.js seed scripts instead:" -ForegroundColor Yellow
Write-Host "  cd ..\services\auth-service && npm run seed" -ForegroundColor Cyan
Write-Host "  cd ..\services\expense-service && npm run seed" -ForegroundColor Cyan
Write-Host "  cd ..\services\user-service && npm run seed" -ForegroundColor Cyan

Remove-Item "$env:TEMP\check-mongo.js" -ErrorAction SilentlyContinue

