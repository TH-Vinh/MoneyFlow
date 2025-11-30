#!/bin/bash
# Bash script to start all services
# Usage: ./start-services.sh

echo "Starting MoneyFlow Services..."

# Start Auth Service
echo "Starting Auth Service..."
cd services/auth-service
npm start &
AUTH_PID=$!
cd ../..

sleep 2

# Start Expense Service
echo "Starting Expense Service..."
cd services/expense-service
npm start &
EXPENSE_PID=$!
cd ../..

sleep 2

# Start User Service
echo "Starting User Service..."
cd services/user-service
npm start &
USER_PID=$!
cd ../..

sleep 2

# Start API Gateway
echo "Starting API Gateway..."
cd api-gateway
npm start &
GATEWAY_PID=$!
cd ..

echo "All services started!"
echo "Auth Service: http://localhost:3001"
echo "Expense Service: http://localhost:3002"
echo "User Service: http://localhost:3003"
echo "API Gateway: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
trap "kill $AUTH_PID $EXPENSE_PID $USER_PID $GATEWAY_PID; exit" INT
wait

