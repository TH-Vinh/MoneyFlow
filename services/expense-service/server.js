const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const expenseRoutes = require('./routes/expense.routes');
const authMiddleware = require('./middleware/auth.middleware');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_expenses', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Expense Service: MongoDB connected'))
.catch(err => console.error('Expense Service: MongoDB connection error:', err));

// Routes
app.use('/api/expenses', authMiddleware, expenseRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'expense-service' });
});

app.listen(PORT, () => {
  console.log(`Expense Service running on port ${PORT}`);
});

