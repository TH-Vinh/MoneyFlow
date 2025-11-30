// Script để import dữ liệu vào MongoDB bằng mongosh
// Chạy: mongosh mongodb://localhost:27017 < import-mongosh.js

// Import Users
print('Importing users...');
use('moneyflow_auth');
db.users.deleteMany({});

const users = [
  {
    email: "trien@gmail.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "002",
    createdAt: new Date("2023-12-15T08:30:00.000Z")
  },
  {
    email: "vu@yahoo.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "001",
    createdAt: new Date("2023-12-20T10:15:00.000Z")
  },
  {
    email: "tuyet@gmail.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "003",
    createdAt: new Date("2024-01-05T14:20:00.000Z")
  },
  {
    email: "vinh@gmail.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "004",
    createdAt: new Date("2024-01-10T09:45:00.000Z")
  },
  {
    email: "thi@outlook.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "005",
    createdAt: new Date("2024-01-12T16:30:00.000Z")
  },
  {
    email: "admin.trien@moneyflow.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "admin-002",
    createdAt: new Date("2023-12-15T08:30:00.000Z")
  },
  {
    email: "admin.vu@moneyflow.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "admin-001",
    createdAt: new Date("2023-12-20T10:15:00.000Z")
  },
  {
    email: "admin.tuyet@moneyflow.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "admin-003",
    createdAt: new Date("2024-01-05T14:20:00.000Z")
  },
  {
    email: "admin.vinh@moneyflow.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "admin-004",
    createdAt: new Date("2024-01-10T09:45:00.000Z")
  },
  {
    email: "admin.thi@moneyflow.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
    userId: "admin-005",
    createdAt: new Date("2024-01-12T16:30:00.000Z")
  }
];

const userResult = db.users.insertMany(users);
print(`Inserted ${userResult.insertedCount} users`);

// Import Expenses
print('\nImporting expenses...');
use('moneyflow_expenses');
db.expenses.deleteMany({});

// Đọc file JSON expenses (sẽ được load từ file)
// Hoặc import trực tiếp bằng mongoimport

print('\n✅ Users imported successfully!');
print('Please import expenses and profiles using mongoimport or manually.');

