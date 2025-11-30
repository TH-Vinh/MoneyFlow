# PowerShell script để import dữ liệu đơn giản
# Đảm bảo MongoDB đang chạy trước khi chạy script này

Write-Host "Importing MoneyFlow data into MongoDB..." -ForegroundColor Green
Write-Host ""

# Xác định MongoDB command (mongosh hoặc mongo)
$mongoCmd = "mongosh"
try {
    $null = Get-Command mongosh -ErrorAction Stop
} catch {
    try {
        $null = Get-Command mongo -ErrorAction Stop
        $mongoCmd = "mongo"
        Write-Host "Using 'mongo' command (mongosh not found)" -ForegroundColor Yellow
    } catch {
        Write-Host "❌ Neither 'mongosh' nor 'mongo' found. Please install MongoDB Shell." -ForegroundColor Red
        Write-Host "Download from: https://www.mongodb.com/try/download/shell" -ForegroundColor Yellow
        exit 1
    }
}

$MONGODB_URI = "mongodb://localhost:27017"

# Kiểm tra MongoDB connection
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
try {
    if ($mongoCmd -eq "mongosh") {
        & $mongoCmd "$MONGODB_URI" --eval "db.adminCommand('ping')" --quiet 2>&1 | Out-Null
    } else {
        & $mongoCmd "$MONGODB_URI" --eval "db.adminCommand('ping')" --quiet 2>&1 | Out-Null
    }
    if ($LASTEXITCODE -ne 0 -and $LASTEXITCODE -ne $null) {
        Write-Host "❌ Cannot connect to MongoDB. Please make sure MongoDB is running." -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ MongoDB connection OK" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Could not verify connection, but continuing..." -ForegroundColor Yellow
}

Write-Host ""

# Lấy đường dẫn script hiện tại
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrEmpty($scriptPath)) {
    $scriptPath = $PSScriptRoot
}
if ([string]::IsNullOrEmpty($scriptPath)) {
    $scriptPath = Get-Location
}

Write-Host "Script path: $scriptPath" -ForegroundColor Gray

# Import Users
Write-Host "Importing users..." -ForegroundColor Yellow
$userFile = Join-Path $scriptPath "auth-service-users.json"
if (Test-Path $userFile) {
    Write-Host "  Found file: $userFile" -ForegroundColor Gray
    if ($mongoCmd -eq "mongosh") {
        & $mongoCmd "$MONGODB_URI/moneyflow_auth" --eval "db.users.deleteMany({})" --quiet 2>&1 | Out-Null
    } else {
        & $mongoCmd "$MONGODB_URI/moneyflow_auth" --eval "db.users.deleteMany({})" --quiet 2>&1 | Out-Null
    }
    
    # Kiểm tra mongoimport
    $importCmd = "mongoimport"
    try {
        $null = Get-Command mongoimport -ErrorAction Stop
    } catch {
        Write-Host "❌ 'mongoimport' not found. Please install MongoDB Database Tools." -ForegroundColor Red
        Write-Host "Download from: https://www.mongodb.com/try/download/database-tools" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Alternative: Import manually using mongosh/mongo:" -ForegroundColor Yellow
        Write-Host "  mongosh mongodb://localhost:27017/moneyflow_auth" -ForegroundColor Cyan
        Write-Host "  db.users.insertMany([...])" -ForegroundColor Cyan
        exit 1
    }
    
    & $importCmd --uri "$MONGODB_URI" --db moneyflow_auth --collection users --file $userFile --jsonArray
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Users imported" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to import users (Exit code: $LASTEXITCODE)" -ForegroundColor Red
    }
} else {
    Write-Host "❌ File not found: $userFile" -ForegroundColor Red
}

Write-Host ""

# Import Expenses
Write-Host "Importing expenses..." -ForegroundColor Yellow
$expenseFile = Join-Path $scriptPath "expense-service-expenses.json"
if (Test-Path $expenseFile) {
    Write-Host "  Found file: $expenseFile" -ForegroundColor Gray
    if ($mongoCmd -eq "mongosh") {
        & $mongoCmd "$MONGODB_URI/moneyflow_expenses" --eval "db.expenses.deleteMany({})" --quiet 2>&1 | Out-Null
    } else {
        & $mongoCmd "$MONGODB_URI/moneyflow_expenses" --eval "db.expenses.deleteMany({})" --quiet 2>&1 | Out-Null
    }
    
    & mongoimport --uri "$MONGODB_URI" --db moneyflow_expenses --collection expenses --file $expenseFile --jsonArray
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Expenses imported" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to import expenses (Exit code: $LASTEXITCODE)" -ForegroundColor Red
    }
} else {
    Write-Host "❌ File not found: $expenseFile" -ForegroundColor Red
}

Write-Host ""

# Import Profiles
Write-Host "Importing profiles..." -ForegroundColor Yellow
$profileFile = Join-Path $scriptPath "user-service-profiles.json"
if (Test-Path $profileFile) {
    Write-Host "  Found file: $profileFile" -ForegroundColor Gray
    if ($mongoCmd -eq "mongosh") {
        & $mongoCmd "$MONGODB_URI/moneyflow_users" --eval "db.userprofiles.deleteMany({})" --quiet 2>&1 | Out-Null
    } else {
        & $mongoCmd "$MONGODB_URI/moneyflow_users" --eval "db.userprofiles.deleteMany({})" --quiet 2>&1 | Out-Null
    }
    
    & mongoimport --uri "$MONGODB_URI" --db moneyflow_users --collection userprofiles --file $profileFile --jsonArray
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Profiles imported" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to import profiles (Exit code: $LASTEXITCODE)" -ForegroundColor Red
    }
} else {
    Write-Host "❌ File not found: $profileFile" -ForegroundColor Red
}

Write-Host ""
Write-Host "Checking imported data..." -ForegroundColor Cyan

# Kiểm tra số lượng
if ($mongoCmd -eq "mongosh") {
    $userCount = & $mongoCmd "$MONGODB_URI/moneyflow_auth" --eval "db.users.countDocuments()" --quiet 2>&1 | Select-Object -Last 1
    $expenseCount = & $mongoCmd "$MONGODB_URI/moneyflow_expenses" --eval "db.expenses.countDocuments()" --quiet 2>&1 | Select-Object -Last 1
    $profileCount = & $mongoCmd "$MONGODB_URI/moneyflow_users" --eval "db.userprofiles.countDocuments()" --quiet 2>&1 | Select-Object -Last 1
} else {
    $userCount = & $mongoCmd "$MONGODB_URI/moneyflow_auth" --eval "db.users.countDocuments()" --quiet 2>&1 | Select-Object -Last 1
    $expenseCount = & $mongoCmd "$MONGODB_URI/moneyflow_expenses" --eval "db.expenses.countDocuments()" --quiet 2>&1 | Select-Object -Last 1
    $profileCount = & $mongoCmd "$MONGODB_URI/moneyflow_users" --eval "db.userprofiles.countDocuments()" --quiet 2>&1 | Select-Object -Last 1
}

Write-Host "Users: $userCount" -ForegroundColor Cyan
Write-Host "Expenses: $expenseCount" -ForegroundColor Cyan
Write-Host "Profiles: $profileCount" -ForegroundColor Cyan

Write-Host ""
Write-Host "✅ Import completed!" -ForegroundColor Green
Write-Host ""
Write-Host "To verify, run:" -ForegroundColor Yellow
Write-Host "  $mongoCmd mongodb://localhost:27017/moneyflow_auth --eval `"db.users.find().pretty()`"" -ForegroundColor Cyan
