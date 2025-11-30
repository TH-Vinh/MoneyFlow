#!/bin/bash
# Bash script to seed all demo data
# Usage: ./seed-all.sh

echo "Seeding demo data for MoneyFlow..."

# Seed Auth Service
echo ""
echo "Seeding Auth Service..."
cd services/auth-service
npm run seed
cd ../..

# Seed Expense Service
echo ""
echo "Seeding Expense Service..."
cd services/expense-service
npm run seed
cd ../..

# Seed User Service
echo ""
echo "Seeding User Service..."
cd services/user-service
npm run seed
cd ../..

echo ""
echo "✅ All demo data seeded successfully!"
echo ""
echo "Demo accounts:"
echo "  Email: demo1@example.com, Password: password123"
echo "  Email: demo2@example.com, Password: password123"
echo "  Email: admin@moneyflow.com, Password: admin123"

