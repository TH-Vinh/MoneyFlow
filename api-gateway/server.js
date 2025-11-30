const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Service URLs
const AUTH_SERVICE = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
const EXPENSE_SERVICE = process.env.EXPENSE_SERVICE_URL || 'http://localhost:3002';
const USER_SERVICE = process.env.USER_SERVICE_URL || 'http://localhost:3003';

// Proxy middleware for Auth Service
app.use('/api/auth', createProxyMiddleware({
  target: AUTH_SERVICE,
  changeOrigin: true,
  pathRewrite: {
    '^/api/auth': '/api/auth'
  }
}));

// Proxy middleware for Expense Service
app.use('/api/expenses', createProxyMiddleware({
  target: EXPENSE_SERVICE,
  changeOrigin: true,
  pathRewrite: {
    '^/api/expenses': '/api/expenses'
  }
}));

// Proxy middleware for User Service
app.use('/api/users', createProxyMiddleware({
  target: USER_SERVICE,
  changeOrigin: true,
  pathRewrite: {
    '^/api/users': '/api/users'
  }
}));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'api-gateway',
    services: {
      auth: AUTH_SERVICE,
      expense: EXPENSE_SERVICE,
      user: USER_SERVICE
    }
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Auth Service: ${AUTH_SERVICE}`);
  console.log(`Expense Service: ${EXPENSE_SERVICE}`);
  console.log(`User Service: ${USER_SERVICE}`);
});

