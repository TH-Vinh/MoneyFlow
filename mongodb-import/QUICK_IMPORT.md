# Hướng dẫn Import Nhanh

## Vấn đề: mongosh không được nhận diện

Nếu bạn gặp lỗi `mongosh not found`, có 2 cách giải quyết:

## Cách 1: Cài đặt MongoDB Tools (Khuyến nghị)

1. **Cài MongoDB Shell (mongosh):**
   - Download: https://www.mongodb.com/try/download/shell
   - Hoặc: `winget install MongoDB.Shell`

2. **Cài MongoDB Database Tools (mongoimport):**
   - Download: https://www.mongodb.com/try/download/database-tools
   - Hoặc: `winget install MongoDB.DatabaseTools`

3. **Restart PowerShell** sau khi cài đặt

4. **Chạy lại script:**
   ```powershell
   cd C:\Users\ACER\Desktop\MoneyFlow\mongodb-import
   .\import-simple.ps1
   ```

## Cách 2: Dùng Node.js Seed Scripts (Không cần mongosh)

Nếu không muốn cài MongoDB Tools, dùng seed scripts:

```powershell
# Từ thư mục MoneyFlow
cd services\auth-service
npm install
npm run seed

cd ..\expense-service
npm install
npm run seed

cd ..\user-service
npm install
npm run seed
```

## Cách 3: Import thủ công bằng MongoDB Compass

1. Mở MongoDB Compass
2. Kết nối: `mongodb://localhost:27017`
3. Chọn database `moneyflow_auth`
4. Chọn collection `users`
5. Click "Add Data" > "Import File"
6. Chọn file `auth-service-users.json`
7. Lặp lại cho các collections khác

## Cách 4: Dùng mongo (phiên bản cũ)

Nếu bạn có `mongo` (không phải `mongosh`):

```powershell
# Sửa script để dùng mongo
# Hoặc chạy thủ công:

mongo mongodb://localhost:27017/moneyflow_auth --eval "db.users.deleteMany({})"
mongoimport --uri mongodb://localhost:27017 --db moneyflow_auth --collection users --file auth-service-users.json --jsonArray
```

## Kiểm tra sau khi import

```powershell
# Nếu có mongosh
mongosh mongodb://localhost:27017/moneyflow_auth --eval "db.users.countDocuments()"

# Nếu có mongo
mongo mongodb://localhost:27017/moneyflow_auth --eval "db.users.countDocuments()"

# Hoặc dùng MongoDB Compass để xem trực quan
```

## Troubleshooting

### Lỗi: "Cannot connect to MongoDB"
- Đảm bảo MongoDB đang chạy
- Kiểm tra service: `Get-Service MongoDB` (nếu dùng Windows Service)
- Hoặc chạy: `mongod` trong terminal riêng

### Lỗi: "File not found"
- Đảm bảo bạn đang ở đúng thư mục
- Hoặc dùng đường dẫn đầy đủ: `C:\Users\ACER\Desktop\MoneyFlow\mongodb-import`

### Lỗi: "mongoimport not found"
- Cài MongoDB Database Tools
- Hoặc dùng cách 2 (Node.js seed scripts)

## Khuyến nghị

**Cách nhanh nhất:** Dùng Node.js seed scripts (Cách 2) vì không cần cài thêm tools.

