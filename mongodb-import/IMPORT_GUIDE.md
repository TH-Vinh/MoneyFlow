# Hướng dẫn Import Dữ liệu vào MongoDB

## Vấn đề: Dữ liệu không xuất hiện trong MongoDB

Nếu bạn đã import nhưng không thấy dữ liệu, hãy thử các cách sau:

## Cách 1: Kiểm tra dữ liệu hiện có

```bash
mongosh mongodb://localhost:27017 < mongodb-import/check-data.js
```

Hoặc kiểm tra thủ công:

```bash
# Kiểm tra users
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.countDocuments()"

# Kiểm tra expenses
mongosh mongodb://localhost:27017/moneyflow_expenses --eval "db.expenses.countDocuments()"

# Kiểm tra profiles
mongosh mongodb://localhost:27017/moneyflow_users --eval "db.userprofiles.countDocuments()"
```

## Cách 2: Import bằng PowerShell Script (Windows)

```powershell
cd mongodb-import
.\import-simple.ps1
```

Script này sẽ:
- Kiểm tra kết nối MongoDB
- Xóa dữ liệu cũ
- Import dữ liệu mới
- Kiểm tra kết quả

## Cách 3: Import thủ công từng file

### Import Users
```bash
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.deleteMany({})"
mongoimport --uri mongodb://localhost:27017 --db moneyflow_auth --collection users --file mongodb-import/auth-service-users.json --jsonArray
```

### Import Expenses
```bash
mongosh mongodb://localhost:27017/moneyflow_expenses --eval "db.expenses.deleteMany({})"
mongoimport --uri mongodb://localhost:27017 --db moneyflow_expenses --collection expenses --file mongodb-import/expense-service-expenses.json --jsonArray
```

### Import Profiles
```bash
mongosh mongodb://localhost:27017/moneyflow_users --eval "db.userprofiles.deleteMany({})"
mongoimport --uri mongodb://localhost:27017 --db moneyflow_users --collection userprofiles --file mongodb-import/user-service-profiles.json --jsonArray
```

## Cách 4: Import bằng mongosh trực tiếp

```bash
mongosh mongodb://localhost:27017
```

Sau đó chạy các lệnh:

```javascript
// Import Users
use moneyflow_auth
db.users.deleteMany({})
db.users.insertMany([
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
  }
  // ... thêm các users khác
])
```

## Troubleshooting

### Lỗi: "mongoimport not found"
- Cài đặt MongoDB Database Tools: https://www.mongodb.com/try/download/database-tools

### Lỗi: "mongosh not found"
- Cài đặt MongoDB Shell: https://www.mongodb.com/try/download/shell

### Lỗi: "Cannot connect to MongoDB"
- Đảm bảo MongoDB đang chạy: `mongod` hoặc service MongoDB
- Kiểm tra port: mặc định là 27017

### Dữ liệu import nhưng không thấy
- Kiểm tra database name: `moneyflow_auth`, `moneyflow_expenses`, `moneyflow_users`
- Kiểm tra collection name: `users`, `expenses`, `userprofiles`
- Xem tất cả databases: `show dbs`
- Xem collections: `show collections`

### Format JSON không đúng
- Đảm bảo file JSON là array: `[{...}, {...}]`
- Không có trailing comma
- Dates phải đúng format: `{"$date": "2024-01-15T00:00:00.000Z"}`

## Kiểm tra sau khi import

```bash
# Đếm số lượng
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.countDocuments()"
mongosh mongodb://localhost:27017/moneyflow_expenses --eval "db.expenses.countDocuments()"
mongosh mongodb://localhost:27017/moneyflow_users --eval "db.userprofiles.countDocuments()"

# Xem dữ liệu mẫu
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.find().limit(2).pretty()"
```

## Lưu ý

- Password trong file JSON là hash mẫu, có thể không hoạt động
- Để có password thực sự, đăng ký qua API hoặc dùng seed script Node.js
- Tất cả users và admin dùng cùng password hash: `password123`

