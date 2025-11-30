# MoneyFlow - Hệ thống Quản lý Tiêu dùng Cá nhân (SOA Architecture)

Hệ thống quản lý chi tiêu cá nhân được xây dựng theo kiến trúc SOA với Express.js backend và Angular frontend.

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
   - Thống kê và báo cáo theo tháng
   - Phân loại chi tiêu

3. **User Service** (Port 3003)
   - Quản lý thông tin người dùng
   - Cập nhật profile
   - Quản lý cài đặt (tiền tệ, ngôn ngữ, ngân sách)

### Frontend (Angular)

- Angular application với routing
- JWT authentication
- Giao tiếp với các backend services
- UI/UX hiện đại, responsive
- Thống kê chi tiêu theo tháng với biểu đồ
- Quản lý ngân sách hàng tháng

## Cấu trúc Dự án

```
MoneyFlow/
├── services/
│   ├── auth-service/          # Authentication Service
│   ├── expense-service/       # Expense Management Service
│   └── user-service/          # User Management Service
├── frontend/                   # Angular Application
├── api-gateway/                # API Gateway (optional)
├── mongodb-import/             # Demo data và scripts import
└── docker-compose.yml          # Docker Compose configuration
```

## Yêu cầu Hệ thống

- Node.js >= 18.x
- npm hoặc yarn
- MongoDB (hoặc sử dụng Docker)
- Angular CLI (cho frontend)

## Cài đặt và Chạy

### 1. Clone repository

```bash
git clone <repository-url>
cd MoneyFlow
```

### 2. Cài đặt MongoDB

Đảm bảo MongoDB đang chạy trên `localhost:27017` hoặc sử dụng Docker:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 3. Cài đặt Backend Services

Mỗi service cần cài đặt dependencies:

```bash
# Authentication Service
cd services/auth-service
npm install

# Expense Service
cd ../expense-service
npm install

# User Service
cd ../user-service
npm install

# API Gateway (optional)
cd ../../api-gateway
npm install
```

### 4. Cấu hình Environment Variables

Tạo file `.env` trong mỗi service (hoặc copy từ `.env.example` nếu có):

**services/auth-service/.env:**
```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=24h
MONGODB_URI=mongodb://localhost:27017/moneyflow_auth
```

**services/expense-service/.env:**
```env
PORT=3002
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_expenses
```

**services/user-service/.env:**
```env
PORT=3003
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_users
```

**Lưu ý:** Tất cả services phải dùng cùng `JWT_SECRET` để xác thực token.

### 5. Chạy Backend Services

Sử dụng script có sẵn:

**Windows:**
```powershell
.\start-services.ps1
```

**Linux/Mac:**
```bash
chmod +x start-services.sh
./start-services.sh
```

Hoặc chạy thủ công từng service trong terminal riêng:

```bash
# Terminal 1 - Auth Service
cd services/auth-service
npm start

# Terminal 2 - Expense Service
cd services/expense-service
npm start

# Terminal 3 - User Service
cd services/user-service
npm start

# Terminal 4 - API Gateway (optional)
cd api-gateway
npm start
```

### 6. Cài đặt và Chạy Frontend

```bash
cd frontend
npm install
ng serve
```

Frontend sẽ chạy tại `http://localhost:4200`

### 7. Import Demo Data (Tùy chọn)

Để import dữ liệu demo vào MongoDB:

**Windows:**
```powershell
cd mongodb-import
.\import-all.ps1
```

**Linux/Mac:**
```bash
cd mongodb-import
chmod +x import-all.sh
./import-all.sh
```

Hoặc sử dụng seed scripts:

```bash
# Seed Auth Service
cd services/auth-service
npm run seed

# Seed Expense Service
cd ../expense-service
npm run seed

# Seed User Service
cd ../user-service
npm run seed
```

## Sử dụng Docker (Khuyến nghị)

```bash
# Chạy tất cả services với Docker Compose
docker-compose up -d

# Xem logs
docker-compose logs -f

# Dừng services
docker-compose down
```

## Tính năng

- ✅ Đăng ký/Đăng nhập với JWT
- ✅ Quản lý chi tiêu (CRUD)
- ✅ Thống kê chi tiêu theo tháng
- ✅ Phân loại chi tiêu theo danh mục
- ✅ Quản lý ngân sách hàng tháng
- ✅ Cài đặt tiền tệ (VND, USD, EUR)
- ✅ Cài đặt ngôn ngữ (Tiếng Việt, English)
- ✅ Dashboard với biểu đồ trực quan

## API Endpoints

### Authentication Service (http://localhost:3001)
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/verify` - Xác thực token

### Expense Service (http://localhost:3002)
- `GET /api/expenses` - Lấy danh sách chi tiêu
- `POST /api/expenses` - Tạo chi tiêu mới
- `GET /api/expenses/:id` - Lấy chi tiêu theo ID
- `PUT /api/expenses/:id` - Cập nhật chi tiêu
- `DELETE /api/expenses/:id` - Xóa chi tiêu
- `GET /api/expenses/stats/summary` - Thống kê tổng quan
- `GET /api/expenses/stats/monthly?year=2025` - Thống kê theo tháng

### User Service (http://localhost:3003)
- `GET /api/users/profile` - Lấy thông tin profile
- `PUT /api/users/profile` - Cập nhật profile
- `GET /api/users/settings` - Lấy cài đặt
- `PUT /api/users/settings` - Cập nhật cài đặt

## Công nghệ Sử dụng

- **Backend**: Express.js, Node.js
- **Frontend**: Angular 16, TypeScript
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Database**: MongoDB với Mongoose
- **Communication**: HTTP/REST API
- **Containerization**: Docker, Docker Compose

## Thư mục mongodb-import

Thư mục `mongodb-import/` chứa:
- **JSON files**: Dữ liệu demo để import vào MongoDB
  - `auth-service-users.json` - Users và admin accounts
  - `expense-service-expenses.json` - Chi tiêu mẫu
  - `user-service-profiles.json` - Profiles mẫu
- **Scripts**: Scripts để import dữ liệu
  - `import-all.ps1` / `import-all.sh` - Import tất cả dữ liệu
  - `import-simple.ps1` - Import đơn giản (Windows)
  - `generate-hashed-passwords.js` - Generate hashed passwords

**Lưu ý:** Thư mục này quan trọng nếu bạn muốn có dữ liệu demo để test. Có thể xóa nếu không cần.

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

### Frontend không chạy
- Đảm bảo đã cài đặt Angular CLI: `npm install -g @angular/cli`
- Kiểm tra `angular.json` có cấu hình đúng

## License

ISC
