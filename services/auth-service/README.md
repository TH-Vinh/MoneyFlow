# Authentication Service

Dịch vụ xác thực và quản lý người dùng cho hệ thống MoneyFlow.

## Chức năng

- Đăng ký người dùng mới
- Đăng nhập và tạo JWT token
- Xác thực JWT token
- Mã hóa mật khẩu với bcrypt

## Cài đặt

```bash
npm install
```

## Cấu hình

Tạo file `.env` từ `.env.example`:

```bash
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=24h
MONGODB_URI=mongodb://localhost:27017/moneyflow_auth
```

## Chạy

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### POST /api/auth/register
Đăng ký người dùng mới

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Đăng ký thành công",
  "token": "jwt-token",
  "userId": "user-id",
  "email": "user@example.com"
}
```

### POST /api/auth/login
Đăng nhập

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Đăng nhập thành công",
  "token": "jwt-token",
  "userId": "user-id",
  "email": "user@example.com"
}
```

### POST /api/auth/verify
Xác thực JWT token

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "valid": true,
  "userId": "user-id",
  "email": "user@example.com"
}
```

