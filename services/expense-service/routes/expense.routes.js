const express = require('express');
const Expense = require('../models/Expense');
const router = express.Router();

// Get all expenses for user
router.get('/', async (req, res) => {
  try {
    const { startDate, endDate, category } = req.query;
    const query = { userId: req.userId };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        // Start of day in local timezone
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        query.date.$gte = start;
      }
      if (endDate) {
        // End of day in local timezone
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    if (category) {
      query.category = category;
    }

    console.log('Query expenses:', JSON.stringify(query, null, 2));

    const expenses = await Expense.find(query)
      .sort({ date: -1 })
      .limit(100);

    console.log('Found expenses:', expenses.length);
    res.json(expenses);
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Get expense by ID
router.get('/:id', async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!expense) {
      return res.status(404).json({ message: 'Không tìm thấy chi tiêu' });
    }

    res.json(expense);
  } catch (error) {
    console.error('Get expense error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Create expense
router.post('/', async (req, res) => {
  try {
    const { amount, description, category, date } = req.body;

    if (!amount || !description) {
      return res.status(400).json({ message: 'Số tiền và mô tả là bắt buộc' });
    }

    const expense = new Expense({
      userId: req.userId,
      amount,
      description,
      category: category || 'Khác',
      date: date ? new Date(date) : new Date()
    });

    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    console.error('Create expense error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Update expense
router.put('/:id', async (req, res) => {
  try {
    const { amount, description, category, date } = req.body;

    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        amount,
        description,
        category,
        date: date ? new Date(date) : undefined,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!expense) {
      return res.status(404).json({ message: 'Không tìm thấy chi tiêu' });
    }

    res.json(expense);
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Delete expense
router.delete('/:id', async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!expense) {
      return res.status(404).json({ message: 'Không tìm thấy chi tiêu' });
    }

    res.json({ message: 'Xóa chi tiêu thành công' });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Get statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { userId: req.userId };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const expenses = await Expense.find(query);
    
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const byCategory = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    const stats = {
      total,
      count: expenses.length,
      average: expenses.length > 0 ? total / expenses.length : 0,
      byCategory
    };

    res.json(stats);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Get monthly statistics
router.get('/stats/monthly', async (req, res) => {
  try {
    const { year } = req.query;
    const selectedYear = year ? parseInt(year) : new Date().getFullYear();
    const query = { userId: req.userId };

    // Filter by year
    const startDate = new Date(selectedYear, 0, 1);
    const endDate = new Date(selectedYear, 11, 31, 23, 59, 59);
    query.date = { $gte: startDate, $lte: endDate };

    const expenses = await Expense.find(query);

    // Initialize all 12 months
    const monthlyData = {};
    for (let month = 1; month <= 12; month++) {
      const monthStr = month < 10 ? '0' + month : String(month);
      const monthKey = `${selectedYear}-${monthStr}`;
      const date = new Date(selectedYear, month - 1, 1);
      const monthName = date.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });
      
      monthlyData[monthKey] = {
        month: monthKey,
        monthName: monthName,
        monthNumber: month,
        total: 0,
        count: 0,
        average: 0,
        byCategory: {}
      };
    }
    
    // Fill with actual data
    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const month = date.getMonth() + 1;
      const monthStr = month < 10 ? '0' + month : String(month);
      const monthKey = `${date.getFullYear()}-${monthStr}`;
      
      if (monthlyData[monthKey]) {
        monthlyData[monthKey].total += expense.amount;
        monthlyData[monthKey].count += 1;
        
        if (!monthlyData[monthKey].byCategory[expense.category]) {
          monthlyData[monthKey].byCategory[expense.category] = 0;
        }
        monthlyData[monthKey].byCategory[expense.category] += expense.amount;
      }
    });

    // Calculate averages and sort by month
    const result = Object.values(monthlyData).map(data => ({
      ...data,
      average: data.count > 0 ? data.total / data.count : 0
    })).sort((a, b) => a.monthNumber - b.monthNumber);

    res.json(result);
  } catch (error) {
    console.error('Get monthly stats error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

module.exports = router;

