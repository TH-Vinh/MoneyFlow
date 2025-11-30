# Hướng dẫn Import Dữ liệu vào MongoDB

## Cách 1: Sử dụng Script tự động

### Windows (PowerShell):
```powershell
.\mongodb-import\import-all.ps1
```

### Linux/Mac (Bash):
```bash
chmod +x mongodb-import/import-all.sh
./mongodb-import/import-all.sh
```

## Cách 2: Import thủ công từng file

### Import Users (Auth Service)

```bash
# Xóa dữ liệu cũ (optional)
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.deleteMany({})"

# Import dữ liệu mới
mongoimport --uri mongodb://localhost:27017 --db moneyflow_auth --collection users --file mongodb-import/auth-service-users.json --jsonArray
```

### Import Expenses (Expense Service)

```bash
# Xóa dữ liệu cũ (optional)
mongosh mongodb://localhost:27017/moneyflow_expenses --eval "db.expenses.deleteMany({})"

# Import dữ liệu mới
mongoimport --uri mongodb://localhost:27017 --db moneyflow_expenses --collection expenses --file mongodb-import/expense-service-expenses.json --jsonArray
```

### Import User Profiles (User Service)

```bash
# Xóa dữ liệu cũ (optional)
mongosh mongodb://localhost:27017/moneyflow_users --eval "db.userprofiles.deleteMany({})"

# Import dữ liệu mới
mongoimport --uri mongodb://localhost:27017 --db moneyflow_users --collection userprofiles --file mongodb-import/user-service-profiles.json --jsonArray
```

## Cách 3: Sử dụng mongosh (MongoDB Shell)

### Import Users
```javascript
use moneyflow_auth
db.users.deleteMany({})
db.users.insertMany([
  {
    email: "demo1@example.com",
    password: "$2a$10$rOzJ8K5qX5qX5qX5qX5qXe5qX5qX5qX5qX5qX5qX5qX5qX5q",
    userId: "demo-user-1",
    createdAt: new Date()
  },
  {
    email: "demo2@example.com",
    password: "$2a$10$rOzJ8K5qX5qX5qX5qX5qXe5qX5qX5qX5qX5qX5qX5qX5qX5q",
    userId: "demo-user-2",
    createdAt: new Date()
  },
  {
    email: "admin@moneyflow.com",
    password: "$2a$10$rOzJ8K5qX5qX5qX5qX5qXe5qX5qX5qX5qX5qX5qX5qX5qX5q",
    userId: "admin-user-1",
    createdAt: new Date()
  }
])
```

## Lưu ý quan trọng về Passwords

⚠️ **CẢNH BÁO**: Các file JSON chứa password đã được hash, nhưng đây chỉ là placeholder. 

**Để có password thực sự hoạt động, bạn cần:**

1. **Sử dụng seed script Node.js** (khuyến nghị):
   ```bash
   npm run seed
   ```
   Script này sẽ tự động hash password đúng cách.

2. **Hoặc đăng ký qua API**:
   - Gọi API `POST /api/auth/register` với email và password
   - Password sẽ được hash tự động

3. **Hoặc hash password thủ công**:
   ```javascript
   const bcrypt = require('bcryptjs');
   const hashedPassword = await bcrypt.hash('password123', 10);
   ```

## Kiểm tra dữ liệu đã import

### Kiểm tra Users
```bash
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.find().pretty()"
```

### Kiểm tra Expenses
```bash
mongosh mongodb://localhost:27017/moneyflow_expenses --eval "db.expenses.find().pretty()"
```

### Kiểm tra Profiles
```bash
mongosh mongodb://localhost:27017/moneyflow_users --eval "db.userprofiles.find().pretty()"
```

## Xóa dữ liệu

Nếu muốn xóa tất cả dữ liệu demo:

```bash
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.deleteMany({})"
mongosh mongodb://localhost:27017/moneyflow_expenses --eval "db.expenses.deleteMany({})"
mongosh mongodb://localhost:27017/moneyflow_users --eval "db.userprofiles.deleteMany({})"
```

## Troubleshooting

### Lỗi: "mongoimport not found"
- Cài đặt MongoDB Database Tools: https://www.mongodb.com/try/download/database-tools
- Hoặc sử dụng `mongosh` với `insertMany()`

### Lỗi: "mongosh not found"
- Cài đặt MongoDB Shell: https://www.mongodb.com/try/download/shell
- Hoặc sử dụng `mongo` (phiên bản cũ)

### Lỗi: "Cannot connect to MongoDB"
- Đảm bảo MongoDB đang chạy
- Kiểm tra connection string

