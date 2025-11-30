const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const Expense = require('./models/Expense');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_expenses';

// Đọc dữ liệu từ file JSON
const jsonPath = path.join(__dirname, '../../mongodb-import/expense-service-expenses.json');
let expensesData = [];

if (fs.existsSync(jsonPath)) {
  const jsonData = fs.readFileSync(jsonPath, 'utf8');
  const jsonExpenses = JSON.parse(jsonData);
  
  // Chuyển đổi từ format MongoDB JSON sang format cho Mongoose
  expensesData = jsonExpenses.map(expense => ({
    userId: expense.userId,
    amount: expense.amount,
    description: expense.description,
    category: expense.category,
    date: expense.date?.$date ? new Date(expense.date.$date) : new Date(expense.date),
    createdAt: expense.createdAt?.$date ? new Date(expense.createdAt.$date) : new Date(),
    updatedAt: expense.updatedAt?.$date ? new Date(expense.updatedAt.$date) : new Date()
  }));
  
  console.log(`Loaded ${expensesData.length} expenses from JSON file`);
} else {
  console.log('JSON file not found, using default data');
  // Dữ liệu mặc định
  expensesData = [];
}

async function seedExpenses() {
  try {
    // Kết nối MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Xóa dữ liệu cũ
    await Expense.deleteMany({});
    console.log('Cleared existing expenses');

    // Tạo expenses mới
    for (const expenseData of expensesData) {
      const expense = new Expense(expenseData);
      await expense.save();
    }

    console.log(`\n✅ Created ${expensesData.length} expenses!`);
    
    // Thống kê theo user
    const byUser = {};
    expensesData.forEach(exp => {
      byUser[exp.userId] = (byUser[exp.userId] || 0) + 1;
    });
    
    console.log('\nExpenses by user:');
    Object.keys(byUser).forEach(userId => {
      console.log(`  - User ${userId}: ${byUser[userId]} expenses`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding expenses:', error);
    process.exit(1);
  }
}

seedExpenses();
