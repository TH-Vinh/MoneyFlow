# Kiến trúc Hệ thống MoneyFlow

## Tổng quan

MoneyFlow được xây dựng theo kiến trúc **SOA (Service-Oriented Architecture)** với các dịch vụ độc lập, có thể scale và phát triển riêng biệt.

## Sơ đồ Kiến trúc

```
┌─────────────────────────────────────────────────────────┐
│                    Angular Frontend                     │
│                  (Port 4200)                           │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ HTTP/REST
                     │
┌────────────────────▼────────────────────────────────────┐
│                  API Gateway                             │
│                  (Port 3000)                             │
│         (Optional - có thể bỏ qua)                       │
└────┬──────────────┬──────────────┬───────────────────────┘
     │              │              │
     │              │              │
┌────▼────┐  ┌─────▼─────┐  ┌─────▼─────┐
│  Auth   │  │  Expense  │  │   User    │
│ Service │  │  Service   │  │  Service  │
│ :3001   │  │   :3002    │  │   :3003   │
└────┬────┘  └─────┬─────┘  └─────┬─────┘
     │             │              │
     └─────────────┴──────────────┘
                   │
         ┌─────────▼─────────┐
         │     MongoDB       │
         │   (Port 27017)    │
         └───────────────────┘
```

## Các Dịch vụ

### 1. Authentication Service (Port 3001)

**Trách nhiệm:**
- Quản lý người dùng (User accounts)
- Đăng ký/Đăng nhập
- Tạo và xác thực JWT tokens
- Mã hóa mật khẩu với bcrypt

**Database:** `moneyflow_auth`
**Collections:** `users`

**API Endpoints:**
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/verify` - Xác thực token

### 2. Expense Service (Port 3002)

**Trách nhiệm:**
- CRUD operations cho chi tiêu
- Lọc và tìm kiếm chi tiêu
- Thống kê chi tiêu
- Phân loại chi tiêu

**Database:** `moneyflow_expenses`
**Collections:** `expenses`

**API Endpoints:**
- `GET /api/expenses` - Lấy danh sách
- `GET /api/expenses/:id` - Lấy chi tiết
- `POST /api/expenses` - Tạo mới
- `PUT /api/expenses/:id` - Cập nhật
- `DELETE /api/expenses/:id` - Xóa
- `GET /api/expenses/stats/summary` - Thống kê

**Bảo mật:** Yêu cầu JWT token

### 3. User Service (Port 3003)

**Trách nhiệm:**
- Quản lý hồ sơ người dùng
- Quản lý cài đặt (settings)
- Thông tin cá nhân

**Database:** `moneyflow_users`
**Collections:** `userprofiles`

**API Endpoints:**
- `GET /api/users/profile` - Lấy hồ sơ
- `PUT /api/users/profile` - Cập nhật hồ sơ
- `GET /api/users/settings` - Lấy cài đặt
- `PUT /api/users/settings` - Cập nhật cài đặt

**Bảo mật:** Yêu cầu JWT token

## Luồng Xác thực JWT

```
1. User đăng nhập
   ↓
2. Auth Service tạo JWT token
   ↓
3. Frontend lưu token vào localStorage
   ↓
4. Mỗi request gửi token trong header:
   Authorization: Bearer <token>
   ↓
5. Service nhận request → Validate token
   ↓
6. Nếu hợp lệ → Xử lý request
   Nếu không → Trả về 401 Unauthorized
```

## Giao tiếp giữa Services

### Frontend → Services
- Frontend giao tiếp trực tiếp với từng service
- Hoặc qua API Gateway (nếu sử dụng)
- Sử dụng HTTP/REST API
- JWT token được gửi trong mọi request

### Service → Service
- Hiện tại: Không có giao tiếp trực tiếp
- Có thể mở rộng: Service-to-service communication qua HTTP
- Hoặc sử dụng message queue (RabbitMQ, Kafka) cho async communication

## Database Design

### Auth Service Database
```javascript
users: {
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  userId: String (unique),
  createdAt: Date
}
```

### Expense Service Database
```javascript
expenses: {
  _id: ObjectId,
  userId: String (indexed),
  amount: Number,
  description: String,
  category: String,
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### User Service Database
```javascript
userprofiles: {
  _id: ObjectId,
  userId: String (unique, indexed),
  fullName: String,
  phone: String,
  address: String,
  avatar: String,
  currency: String,
  language: String,
  budgetLimit: Number,
  notifications: {
    email: Boolean,
    push: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Ưu điểm của Kiến trúc SOA

1. **Tách biệt trách nhiệm**: Mỗi service có một mục đích rõ ràng
2. **Scale độc lập**: Có thể scale từng service riêng biệt
3. **Phát triển độc lập**: Teams có thể làm việc song song
4. **Technology diversity**: Có thể dùng công nghệ khác nhau cho mỗi service
5. **Fault isolation**: Lỗi ở một service không ảnh hưởng service khác
6. **Reusability**: Services có thể được tái sử dụng

## Mở rộng trong tương lai

1. **Message Queue**: Thêm RabbitMQ/Kafka cho async communication
2. **Service Discovery**: Consul hoặc Eureka
3. **Load Balancer**: Nginx hoặc HAProxy
4. **Monitoring**: Prometheus + Grafana
5. **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
6. **API Gateway nâng cao**: Kong hoặc AWS API Gateway
7. **Caching**: Redis cho cache
8. **Event Sourcing**: Cho audit trail

## Bảo mật

1. **JWT Authentication**: Tất cả protected endpoints
2. **Password Hashing**: bcrypt với salt rounds
3. **CORS**: Cấu hình cho phép frontend domain
4. **Input Validation**: Validate input ở mỗi service
5. **Rate Limiting**: Có thể thêm để chống DDoS
6. **HTTPS**: Nên sử dụng trong production

## Deployment

### Development
- Chạy từng service riêng lẻ
- MongoDB local hoặc Docker

### Production
- Docker containers cho mỗi service
- Docker Compose hoặc Kubernetes
- MongoDB cluster
- Reverse proxy (Nginx)
- SSL/TLS certificates

