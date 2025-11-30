# Expense Service

Dịch vụ quản lý chi tiêu cho hệ thống MoneyFlow.

## Chức năng

- CRUD operations cho chi tiêu
- Lọc chi tiêu theo ngày, danh mục
- Thống kê chi tiêu
- Xác thực JWT để đảm bảo bảo mật

## Cài đặt

```bash
npm install
```

## Cấu hình

Tạo file `.env`:

```bash
PORT=3002
JWT_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/moneyflow_expenses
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

### GET /api/expenses
Lấy danh sách chi tiêu

**Query Parameters:**
- `startDate` (optional): Ngày bắt đầu (YYYY-MM-DD)
- `endDate` (optional): Ngày kết thúc (YYYY-MM-DD)
- `category` (optional): Danh mục chi tiêu

### GET /api/expenses/:id
Lấy chi tiết một chi tiêu

### POST /api/expenses
Tạo chi tiêu mới

**Request:**
```json
{
  "amount": 100000,
  "description": "Ăn trưa",
  "category": "Ăn uống",
  "date": "2024-01-15"
}
```

### PUT /api/expenses/:id
Cập nhật chi tiêu

### DELETE /api/expenses/:id
Xóa chi tiêu

### GET /api/expenses/stats/summary
Lấy thống kê chi tiêu

**Query Parameters:**
- `startDate` (optional)
- `endDate` (optional)

**Response:**
```json
{
  "total": 500000,
  "count": 10,
  "average": 50000,
  "byCategory": {
    "Ăn uống": 200000,
    "Giao thông": 300000
  }
}
```

