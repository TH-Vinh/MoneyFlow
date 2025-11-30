const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_auth';

// Đọc dữ liệu từ file JSON
const jsonPath = path.join(__dirname, '../../mongodb-import/auth-service-users.json');
let usersData = [];

if (fs.existsSync(jsonPath)) {
  const jsonData = fs.readFileSync(jsonPath, 'utf8');
  const jsonUsers = JSON.parse(jsonData);
  
  // Chuyển đổi từ format MongoDB JSON sang format cho Mongoose
  usersData = jsonUsers.map(user => ({
    email: user.email,
    password: user.password, // Đã được hash sẵn
    userId: user.userId,
    createdAt: user.createdAt?.$date ? new Date(user.createdAt.$date) : new Date()
  }));
  
  console.log(`Loaded ${usersData.length} users from JSON file`);
} else {
  console.log('JSON file not found, using default data');
  // Dữ liệu mặc định nếu không tìm thấy file
  usersData = [
    {
      email: 'trien@gmail.com',
      password: 'password123', // Chưa hash
      userId: '002'
    },
    {
      email: 'vu@yahoo.com',
      password: 'password123',
      userId: '001'
    },
    {
      email: 'tuyet@gmail.com',
      password: 'password123',
      userId: '003'
    },
    {
      email: 'vinh@gmail.com',
      password: 'password123',
      userId: '004'
    },
    {
      email: 'thi@outlook.com',
      password: 'password123',
      userId: '005'
    },
    {
      email: 'admin.trien@moneyflow.com',
      password: 'password123',
      userId: 'admin-002'
    },
    {
      email: 'admin.vu@moneyflow.com',
      password: 'password123',
      userId: 'admin-001'
    },
    {
      email: 'admin.tuyet@moneyflow.com',
      password: 'password123',
      userId: 'admin-003'
    },
    {
      email: 'admin.vinh@moneyflow.com',
      password: 'password123',
      userId: 'admin-004'
    },
    {
      email: 'admin.thi@moneyflow.com',
      password: 'password123',
      userId: 'admin-005'
    }
  ];
}

async function seedUsers() {
  try {
    // Kết nối MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Xóa dữ liệu cũ
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Tạo users mới
    for (const userData of usersData) {
      // Nếu password đã được hash (bắt đầu bằng $2a$), insert trực tiếp vào DB
      // Nếu chưa hash, dùng User model để hash tự động
      if (userData.password.startsWith('$2a$')) {
        // Password đã hash, insert trực tiếp
        await User.collection.insertOne({
          email: userData.email,
          password: userData.password,
          userId: userData.userId,
          createdAt: userData.createdAt || new Date()
        });
        console.log(`Created user (with hash): ${userData.email} (ID: ${userData.userId})`);
      } else {
        // Password chưa hash, dùng User model để hash tự động
        const user = new User({
          email: userData.email,
          password: userData.password,
          userId: userData.userId,
          createdAt: userData.createdAt || new Date()
        });
        await user.save();
        console.log(`Created user (auto-hash): ${user.email} (ID: ${user.userId})`);
      }
    }

    console.log('\n✅ Seed completed successfully!');
    console.log(`\nCreated ${usersData.length} users:`);
    usersData.forEach(user => {
      console.log(`  - ${user.email} (${user.userId})`);
    });
    console.log('\nPassword for all accounts: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
}

seedUsers();
