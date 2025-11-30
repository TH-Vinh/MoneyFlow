# PowerShell script to import all JSON files into MongoDB
# Usage: .\import-all.ps1

Write-Host "Importing demo data into MongoDB..." -ForegroundColor Green
Write-Host ""

# MongoDB connection
$MONGODB_URI = "mongodb://localhost:27017"

# Import Auth Service Users
Write-Host "Importing Auth Service users..." -ForegroundColor Yellow
mongosh "$MONGODB_URI/moneyflow_auth" --eval "db.users.deleteMany({})"
mongoimport --uri "$MONGODB_URI" --db moneyflow_auth --collection users --file "mongodb-import/auth-service-users.json" --jsonArray

# Import Expense Service Expenses
Write-Host "Importing Expense Service expenses..." -ForegroundColor Yellow
mongosh "$MONGODB_URI/moneyflow_expenses" --eval "db.expenses.deleteMany({})"
mongoimport --uri "$MONGODB_URI" --db moneyflow_expenses --collection expenses --file "mongodb-import/expense-service-expenses.json" --jsonArray

# Import User Service Profiles
Write-Host "Importing User Service profiles..." -ForegroundColor Yellow
mongosh "$MONGODB_URI/moneyflow_users" --eval "db.userprofiles.deleteMany({})"
mongoimport --uri "$MONGODB_URI" --db moneyflow_users --collection userprofiles --file "mongodb-import/user-service-profiles.json" --jsonArray

Write-Host ""
Write-Host "✅ All data imported successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Note: Passwords in JSON files are placeholders." -ForegroundColor Yellow
Write-Host "You need to register/login through the API to get proper hashed passwords." -ForegroundColor Yellow

