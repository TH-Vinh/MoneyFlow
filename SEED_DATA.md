# Hướng dẫn Tạo Dữ liệu Demo

## Tổng quan

Hệ thống có sẵn các script để tạo dữ liệu demo cho tất cả services, giúp bạn test hệ thống ngay mà không cần nhập dữ liệu thủ công.

## Dữ liệu Demo

### Users (Auth Service)

3 tài khoản demo:

1. **demo1@example.com** / password: `password123`
   - User ID: `demo-user-1`
   - Có 8 chi tiêu mẫu

2. **demo2@example.com** / password: `password123`
   - User ID: `demo-user-2`
   - Có 3 chi tiêu mẫu

3. **admin@moneyflow.com** / password: `admin123`
   - User ID: `admin-user-1`
   - Tài khoản admin

### Expenses (Expense Service)

- **demo-user-1**: 8 chi tiêu với các danh mục khác nhau
- **demo-user-2**: 3 chi tiêu

Các danh mục bao gồm:
- Ăn uống
- Giao thông
- Mua sắm
- Giải trí
- Y tế
- Giáo dục
- Hóa đơn

### User Profiles (User Service)

- Profile đầy đủ cho cả 3 users
- Cài đặt mặc định (VND, Tiếng Việt)
- Ngân sách hàng tháng đã được thiết lập

## Cách Chạy Seed

### Cách 1: Chạy tất cả (Khuyến nghị)

**Windows:**
```powershell
.\seed-all.ps1
```

**Linux/Mac:**
```bash
chmod +x seed-all.sh
./seed-all.sh
```

### Cách 2: Chạy từng service riêng

**Auth Service:**
```bash
cd services/auth-service
npm run seed
```

**Expense Service:**
```bash
cd services/expense-service
npm run seed
```

**User Service:**
```bash
cd services/user-service
npm run seed
```

## Yêu cầu

- MongoDB phải đang chạy
- Các services đã được cài đặt dependencies (`npm install`)
- File `.env` đã được cấu hình đúng

## Lưu ý

⚠️ **Cảnh báo**: Script seed sẽ **XÓA TẤT CẢ** dữ liệu hiện có trong database và thay thế bằng dữ liệu demo. Chỉ chạy trong môi trường development!

## Sau khi Seed

1. Mở frontend: http://localhost:4200
2. Đăng nhập với một trong các tài khoản demo:
   - `demo1@example.com` / `password123`
   - `demo2@example.com` / `password123`
   - `admin@moneyflow.com` / `admin123`
3. Bạn sẽ thấy dữ liệu demo đã được tạo sẵn

## Tùy chỉnh Dữ liệu Demo

Bạn có thể chỉnh sửa các file seed để thêm dữ liệu demo của riêng bạn:

- `services/auth-service/seed.js` - Thêm users mới
- `services/expense-service/seed.js` - Thêm expenses mới
- `services/user-service/seed.js` - Thêm profiles mới

Sau đó chạy lại script seed.

## Xóa Dữ liệu Demo

Để xóa dữ liệu demo, bạn có thể:

1. Xóa trực tiếp trong MongoDB:
```javascript
use moneyflow_auth
db.users.deleteMany({})

use moneyflow_expenses
db.expenses.deleteMany({})

use moneyflow_users
db.userprofiles.deleteMany({})
```

2. Hoặc chạy lại script seed (sẽ xóa và tạo lại)

