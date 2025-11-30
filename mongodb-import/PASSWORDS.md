# Thông tin Passwords cho các tài khoản

## Tất cả tài khoản dùng cùng password:

**Password: `password123`**

## Danh sách tài khoản:

### Users thường:

1. **trien@gmail.com**
   - Password: `password123`
   - User ID: `002`

2. **vu@yahoo.com**
   - Password: `password123`
   - User ID: `001`

3. **tuyet@gmail.com**
   - Password: `password123`
   - User ID: `003`

4. **vinh@gmail.com**
   - Password: `password123`
   - User ID: `004`

5. **thi@outlook.com**
   - Password: `password123`
   - User ID: `005`

### Admin accounts:

6. **admin.trien@moneyflow.com**
   - Password: `password123`
   - User ID: `admin-002`

7. **admin.vu@moneyflow.com**
   - Password: `password123`
   - User ID: `admin-001`

8. **admin.tuyet@moneyflow.com**
   - Password: `password123`
   - User ID: `admin-003`

9. **admin.vinh@moneyflow.com**
   - Password: `password123`
   - User ID: `admin-004`

10. **admin.thi@moneyflow.com**
    - Password: `password123`
    - User ID: `admin-005`

## Lưu ý:

- Tất cả passwords đã được hash bằng bcrypt trong database
- Hash trong file JSON: `$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy`
- Password gốc: `password123`
- Khi đăng nhập, sử dụng password gốc: `password123`

## Để đổi password:

1. Đăng nhập với password hiện tại
2. Vào trang Profile
3. Đổi password mới
4. Hoặc đăng ký tài khoản mới qua API

## Bảo mật:

⚠️ **Cảnh báo**: Đây là password mặc định cho môi trường development. 
**KHÔNG sử dụng password này trong production!**

