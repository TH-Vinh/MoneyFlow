# Troubleshooting - Lỗi 401 Unauthorized

## Vấn đề: Lỗi 401 khi đăng nhập

### Nguyên nhân có thể:

1. **Password bị hash 2 lần** (Double hashing)
   - Password trong JSON đã được hash
   - Khi seed, pre-save hook hash lại lần nữa
   - → Password trong DB không khớp với password gốc

2. **Password hash không đúng**
   - Hash trong JSON không khớp với password `password123`

3. **User không tồn tại trong database**
   - Chưa chạy seed script
   - Email không đúng

## Giải pháp:

### Cách 1: Chạy lại seed script (Đã sửa)

```powershell
cd services\auth-service
npm run seed
```

Script đã được sửa để xử lý password đã hash đúng cách.

### Cách 2: Test password hash

```powershell
cd services\auth-service
node test-password.js
```

Script này sẽ kiểm tra xem hash có đúng không.

### Cách 3: Tạo lại users với password mới

Xóa users cũ và tạo lại:

```javascript
// Trong mongosh
use moneyflow_auth
db.users.deleteMany({})
```

Sau đó chạy lại seed script.

### Cách 4: Đăng ký tài khoản mới

Thay vì dùng seed, đăng ký tài khoản mới qua frontend:
- Vào trang Register
- Đăng ký với email và password mới
- Password sẽ được hash đúng cách

### Cách 5: Kiểm tra trong MongoDB

```javascript
// Xem users trong database
use moneyflow_auth
db.users.find().pretty()

// Kiểm tra password hash
db.users.findOne({ email: "vu@yahoo.com" })
```

## Debug Steps:

1. **Kiểm tra Auth Service đang chạy:**
   ```bash
   curl http://localhost:3001/health
   ```

2. **Kiểm tra user có tồn tại:**
   ```javascript
   // Trong mongosh
   use moneyflow_auth
   db.users.findOne({ email: "vu@yahoo.com" })
   ```

3. **Test login bằng curl:**
   ```bash
   curl -X POST http://localhost:3001/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"vu@yahoo.com","password":"password123"}'
   ```

4. **Kiểm tra console logs:**
   - Xem logs của Auth Service
   - Xem có error gì không

## Password mặc định:

- **Tất cả accounts:** `password123`
- **Hash trong JSON:** `$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy`

## Nếu vẫn không được:

1. Xóa tất cả users:
   ```javascript
   use moneyflow_auth
   db.users.deleteMany({})
   ```

2. Chạy lại seed script

3. Hoặc đăng ký tài khoản mới qua API/frontend

