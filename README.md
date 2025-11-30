# MoneyFlow - Hệ thống Quản lý Tiêu dùng Cá nhân (SOA Architecture)

## Kiến trúc Hệ thống

Hệ thống được xây dựng theo kiến trúc SOA (Service-Oriented Architecture) với 3 dịch vụ độc lập:

### Backend Services (Express.js)

1. **Authentication Service** (Port 3001)
   - Đăng ký người dùng
   - Đăng nhập/Đăng xuất
   - Quản lý JWT tokens
   - Xác thực và phân quyền

2. **Expense Service** (Port 3002)
   - CRUD operations cho chi tiêu
   - Thống kê và báo cáo
   - Phân loại chi tiêu

3. **User Service** (Port 3003)
   - Quản lý thông tin người dùng
   - Cập nhật profile
   - Quản lý cài đặt

### Frontend (Angular)

- Angular application với routing
- JWT authentication
- Giao tiếp với các backend services
- UI/UX hiện đại

## Cấu trúc Dự án

```
MoneyFlow/
├── services/
│   ├── auth-service/          # Authentication Service
│   ├── expense-service/       # Expense Management Service
│   └── user-service/          # User Management Service
├── frontend/                   # Angular Application
├── api-gateway/                # API Gateway (optional)
└── README.md
```

## Yêu cầu Hệ thống

- Node.js >= 18.x
- npm hoặc yarn
- MongoDB (hoặc sử dụng Docker)
- Angular CLI (cho frontend)

## Cài đặt và Chạy

### Cách 1: Chạy thủ công

#### 1. Cài đặt MongoDB

Đảm bảo MongoDB đang chạy trên `localhost:27017` hoặc cấu hình trong file `.env` của mỗi service.

#### 2. Cài đặt Backend Services

Mỗi service có thể chạy độc lập:

```bash
# Authentication Service
cd services/auth-service
npm install
# Tạo file .env với các biến môi trường (xem .env.example)
npm start

# Expense Service (terminal mới)
cd services/expense-service
npm install
npm start

# User Service (terminal mới)
cd services/user-service
npm install
npm start

# API Gateway (terminal mới, optional)
cd api-gateway
npm install
npm start
```

#### 3. Cài đặt Frontend

```bash
cd frontend
npm install
ng serve
# Hoặc: npm start
```

Frontend sẽ chạy tại `http://localhost:4200`

### Cách 2: Sử dụng Docker (Khuyến nghị)

```bash
# Chạy tất cả services với Docker Compose
docker-compose up -d

# Xem logs
docker-compose logs -f

# Dừng services
docker-compose down
```

### Cấu hình Environment Variables

Mỗi service cần file `.env` (có thể copy từ `.env.example`):

**Auth Service:**
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=24h
MONGODB_URI=mongodb://localhost:27017/moneyflow_auth
```

**Expense Service:**
```env
PORT=3002
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_expenses
```

**User Service:**
```env
PORT=3003
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_users
```

**Lưu ý:** Tất cả services phải dùng cùng `JWT_SECRET` để xác thực token.

## JWT Authentication

Hệ thống sử dụng JWT (JSON Web Tokens) để xác thực:
- Access tokens được lưu trong localStorage
- Tokens được gửi trong header `Authorization: Bearer <token>`
- Mỗi service xác thực token độc lập

## API Endpoints

### Authentication Service (http://localhost:3001)
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/verify

### Expense Service (http://localhost:3002)
- GET /api/expenses
- POST /api/expenses
- PUT /api/expenses/:id
- DELETE /api/expenses/:id
- GET /api/expenses/stats

### User Service (http://localhost:3003)
- GET /api/users/profile
- PUT /api/users/profile
- GET /api/users/settings

## Công nghệ Sử dụng

- **Backend**: Express.js, Node.js
- **Frontend**: Angular 16, TypeScript
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Database**: MongoDB với Mongoose
- **Communication**: HTTP/REST API
- **API Gateway**: http-proxy-middleware
- **Containerization**: Docker, Docker Compose

## Kiến trúc SOA

Hệ thống được thiết kế theo nguyên tắc SOA:

1. **Service Independence**: Mỗi service có thể phát triển, triển khai và scale độc lập
2. **Loose Coupling**: Services giao tiếp qua REST API
3. **Service Reusability**: Các service có thể được tái sử dụng
4. **API Gateway**: Tập trung routing và quản lý requests
5. **JWT Authentication**: Xác thực tập trung, mỗi service validate token độc lập

## Luồng Xác thực JWT

1. User đăng nhập qua Auth Service → nhận JWT token
2. Frontend lưu token vào localStorage
3. Mỗi request từ frontend gửi token trong header `Authorization: Bearer <token>`
4. Auth Interceptor tự động thêm token vào mọi HTTP request
5. Mỗi service (Expense, User) validate token độc lập
6. Nếu token hợp lệ, service xử lý request; nếu không, trả về 401

## Phát triển và Mở rộng

### Thêm Service mới

1. Tạo thư mục service mới trong `services/`
2. Cài đặt Express và dependencies
3. Implement JWT middleware để xác thực
4. Thêm route vào API Gateway (nếu sử dụng)
5. Cập nhật frontend service để giao tiếp với service mới

### Testing

```bash
# Test Auth Service
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test với token
curl -X GET http://localhost:3002/api/expenses \
  -H "Authorization: Bearer <your-token>"
```

## Troubleshooting

### Lỗi kết nối MongoDB
- Đảm bảo MongoDB đang chạy
- Kiểm tra MONGODB_URI trong file .env

### Lỗi JWT token
- Đảm bảo tất cả services dùng cùng JWT_SECRET
- Kiểm tra token chưa hết hạn

### CORS errors
- Đảm bảo CORS đã được enable trong mỗi service
- Kiểm tra frontend URL trong CORS config

## License

ISC

