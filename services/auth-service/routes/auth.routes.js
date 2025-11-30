const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const router = express.Router();

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('Register request:', { email, passwordLength: password?.length });

    if (!email || !password) {
      return res.status(400).json({ message: 'Email và password là bắt buộc' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Mật khẩu phải có ít nhất 6 ký tự' });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check if user exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      console.log(`Register failed: Email already exists: ${normalizedEmail}`);
      return res.status(400).json({ message: 'Email đã được sử dụng' });
    }

    // Create new user (userId will be auto-generated in pre-validate hook)
    const user = new User({ 
      email: normalizedEmail, 
      password: password
    });
    
    await user.save();
    console.log(`User registered successfully: ${normalizedEmail} (${user.userId})`);

    // Generate token
    const token = generateToken(user.userId);

    res.status(201).json({
      message: 'Đăng ký thành công',
      token,
      userId: user.userId,
      email: user.email
    });
  } catch (error) {
    console.error('Register error:', error);
    
    // Handle specific MongoDB errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({ 
        message: field === 'email' ? 'Email đã được sử dụng' : 'Dữ liệu trùng lặp',
        field: field
      });
    }
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ 
        message: 'Dữ liệu không hợp lệ',
        errors: messages
      });
    }

    res.status(500).json({ 
      message: 'Lỗi server', 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email và password là bắt buộc' });
    }

    // Find user (case insensitive)
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      console.log(`Login failed: User not found for email: ${email}`);
      return res.status(401).json({ message: 'Email hoặc password không đúng' });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      console.log(`Login failed: Invalid password for email: ${email}`);
      return res.status(401).json({ message: 'Email hoặc password không đúng' });
    }

    // Generate token
    const token = generateToken(user.userId);

    console.log(`Login successful: ${email} (${user.userId})`);

    res.json({
      message: 'Đăng nhập thành công',
      token,
      userId: user.userId,
      email: user.email
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Verify Token
router.post('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Token không được cung cấp' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Check if user still exists
    const user = await User.findOne({ userId: decoded.userId });
    if (!user) {
      return res.status(401).json({ message: 'Người dùng không tồn tại' });
    }

    res.json({
      valid: true,
      userId: decoded.userId,
      email: user.email
    });
  } catch (error) {
    res.status(401).json({ message: 'Token không hợp lệ', error: error.message });
  }
});

module.exports = router;

