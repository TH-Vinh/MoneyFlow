# User Service

Dịch vụ quản lý hồ sơ và cài đặt người dùng cho hệ thống MoneyFlow.

## Chức năng

- Quản lý thông tin hồ sơ người dùng
- Quản lý cài đặt (tiền tệ, ngôn ngữ, ngân sách)
- Xác thực JWT để đảm bảo bảo mật

## Cài đặt

```bash
npm install
```

## Cấu hình

Tạo file `.env`:

```bash
PORT=3003
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_users
```

## Chạy

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

Tất cả endpoints yêu cầu JWT token trong header:
```
Authorization: Bearer <token>
```

### GET /api/users/profile
Lấy thông tin hồ sơ người dùng

**Response:**
```json
{
  "userId": "user-id",
  "fullName": "Nguyễn Văn A",
  "phone": "0123456789",
  "address": "123 Đường ABC",
  "currency": "VND",
  "language": "vi",
  "budgetLimit": 5000000
}
```

### PUT /api/users/profile
Cập nhật hồ sơ người dùng

**Request:**
```json
{
  "fullName": "Nguyễn Văn A",
  "phone": "0123456789",
  "address": "123 Đường ABC"
}
```

### GET /api/users/settings
Lấy cài đặt người dùng

### PUT /api/users/settings
Cập nhật cài đặt

**Request:**
```json
{
  "currency": "VND",
  "language": "vi",
  "budgetLimit": 5000000,
  "notifications": {
    "email": true,
    "push": true
  }
}
```

