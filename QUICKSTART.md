# Hướng dẫn Nhanh - MoneyFlow

## Bước 1: Cài đặt MongoDB

### Windows
Tải và cài đặt MongoDB từ: https://www.mongodb.com/try/download/community

Hoặc sử dụng Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

### Linux/Mac
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# Mac
brew install mongodb-community
```

## Bước 2: Cài đặt Dependencies

### Backend Services

```bash
# Auth Service
cd services/auth-service
npm install
cp .env.example .env  # Nếu có
# Chỉnh sửa .env với JWT_SECRET của bạn

# Expense Service
cd ../expense-service
npm install
cp .env.example .env  # Nếu có
# Đảm bảo JWT_SECRET giống với Auth Service

# User Service
cd ../user-service
npm install
cp .env.example .env  # Nếu có
# Đảm bảo JWT_SECRET giống với Auth Service

# API Gateway (Optional)
cd ../../api-gateway
npm install
```

### Frontend

```bash
cd frontend
npm install

# Cài đặt Angular CLI nếu chưa có
npm install -g @angular/cli
```

## Bước 3: Cấu hình Environment Variables

Tạo file `.env` cho mỗi service với nội dung:

**services/auth-service/.env**
```env
PORT=3001
JWT_SECRET=my-super-secret-key-change-in-production
JWT_EXPIRES_IN=24h
MONGODB_URI=mongodb://localhost:27017/moneyflow_auth
```

**services/expense-service/.env**
```env
PORT=3002
JWT_SECRET=my-super-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_expenses
```

**services/user-service/.env**
```env
PORT=3003
JWT_SECRET=my-super-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_users
```

**⚠️ QUAN TRỌNG:** Tất cả services phải dùng cùng `JWT_SECRET`!

## Bước 4: Chạy Services

### Cách 1: Chạy từng service riêng lẻ

Mở 4 terminal windows:

**Terminal 1 - Auth Service:**
```bash
cd services/auth-service
npm start
```

**Terminal 2 - Expense Service:**
```bash
cd services/expense-service
npm start
```

**Terminal 3 - User Service:**
```bash
cd services/user-service
npm start
```

**Terminal 4 - API Gateway (Optional):**
```bash
cd api-gateway
npm start
```

### Cách 2: Sử dụng Script

**Windows:**
```powershell
.\start-services.ps1
```

**Linux/Mac:**
```bash
chmod +x start-services.sh
./start-services.sh
```

### Cách 3: Docker Compose

```bash
docker-compose up -d
```

## Bước 5: Chạy Frontend

```bash
cd frontend
ng serve
# hoặc
npm start
```

Frontend sẽ chạy tại: http://localhost:4200

## Bước 6: Kiểm tra

1. Mở browser: http://localhost:4200
2. Đăng ký tài khoản mới
3. Đăng nhập
4. Thêm chi tiêu
5. Xem dashboard

## Kiểm tra Services

### Auth Service
```bash
curl http://localhost:3001/health
```

### Expense Service
```bash
curl http://localhost:3002/health
```

### User Service
```bash
curl http://localhost:3003/health
```

## Troubleshooting

### Lỗi: "Cannot connect to MongoDB"
- Đảm bảo MongoDB đang chạy
- Kiểm tra MONGODB_URI trong .env

### Lỗi: "JWT token invalid"
- Đảm bảo tất cả services dùng cùng JWT_SECRET
- Kiểm tra token chưa hết hạn

### Lỗi: "Port already in use"
- Thay đổi PORT trong .env
- Hoặc dừng process đang dùng port đó

### Frontend không kết nối được backend
- Kiểm tra CORS đã được enable
- Kiểm tra URL trong services (auth.service.ts, expense.service.ts, user.service.ts)
- Đảm bảo backend services đang chạy

## Cấu trúc URL

- Frontend: http://localhost:4200
- Auth Service: http://localhost:3001
- Expense Service: http://localhost:3002
- User Service: http://localhost:3003
- API Gateway: http://localhost:3000 (nếu sử dụng)

## Next Steps

1. Đọc [README.md](README.md) để hiểu rõ hơn về hệ thống
2. Đọc [ARCHITECTURE.md](ARCHITECTURE.md) để hiểu kiến trúc
3. Xem README trong từng service để biết chi tiết API

