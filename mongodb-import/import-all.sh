#!/bin/bash
# Bash script to import all JSON files into MongoDB
# Usage: ./import-all.sh

echo "Importing demo data into MongoDB..."

# MongoDB connection
MONGODB_URI="mongodb://localhost:27017"

# Import Auth Service Users
echo ""
echo "Importing Auth Service users..."
mongosh "$MONGODB_URI/moneyflow_auth" --eval "db.users.deleteMany({})"
mongoimport --uri "$MONGODB_URI" --db moneyflow_auth --collection users --file "mongodb-import/auth-service-users.json" --jsonArray

# Import Expense Service Expenses
echo ""
echo "Importing Expense Service expenses..."
mongosh "$MONGODB_URI/moneyflow_expenses" --eval "db.expenses.deleteMany({})"
mongoimport --uri "$MONGODB_URI" --db moneyflow_expenses --collection expenses --file "mongodb-import/expense-service-expenses.json" --jsonArray

# Import User Service Profiles
echo ""
echo "Importing User Service profiles..."
mongosh "$MONGODB_URI/moneyflow_users" --eval "db.userprofiles.deleteMany({})"
mongoimport --uri "$MONGODB_URI" --db moneyflow_users --collection userprofiles --file "mongodb-import/user-service-profiles.json" --jsonArray

echo ""
echo "✅ All data imported successfully!"
echo ""
echo "Note: Passwords in JSON files are placeholders."
echo "You need to register/login through the API to get proper hashed passwords."

