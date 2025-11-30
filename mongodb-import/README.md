# MongoDB Import Files

Thư mục này chứa các file JSON để import dữ liệu demo trực tiếp vào MongoDB.

## Files

- `auth-service-users.json` - Dữ liệu users cho Auth Service
- `expense-service-expenses.json` - Dữ liệu expenses cho Expense Service
- `user-service-profiles.json` - Dữ liệu profiles cho User Service

## Cách sử dụng

### Cách 1: Sử dụng Script tự động (Khuyến nghị)

**Windows:**
```powershell
.\mongodb-import\import-all.ps1
```

**Linux/Mac:**
```bash
chmod +x mongodb-import/import-all.sh
./mongodb-import/import-all.sh
```

### Cách 2: Import thủ công

Xem file `import-manual.md` để biết chi tiết.

## Generate Password Hash

Nếu file `auth-service-users.json` chưa có password hash đúng, chạy:

```bash
cd mongodb-import
node generate-hashed-passwords.js
```

Script này sẽ tạo lại file `auth-service-users.json` với password đã được hash đúng cách.

## Lưu ý

⚠️ **Quan trọng**: File `auth-service-users.json` cần có password đã được hash bằng bcrypt. 

Nếu bạn import file JSON trực tiếp mà password chưa được hash đúng, bạn sẽ không thể đăng nhập. 

**Giải pháp:**
1. Chạy `generate-hashed-passwords.js` để tạo password hash
2. Hoặc sử dụng seed script Node.js: `npm run seed` trong mỗi service
3. Hoặc đăng ký user mới qua API

## Dữ liệu Demo

### Users
- `demo1@example.com` / `password123`
- `demo2@example.com` / `password123`
- `admin@moneyflow.com` / `admin123`

### Expenses
- 8 expenses cho `demo-user-1`
- 3 expenses cho `demo-user-2`

### Profiles
- Profile đầy đủ cho cả 3 users

