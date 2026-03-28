# ⚡ TechShop — E-Commerce SOA (Gradle)

## Запуск в IntelliJ IDEA

### 1. Відкрийте проект
File → Open → виберіть папку `shop`  
Оберіть **"Open as Project"**

### 2. Імпортуйте Gradle модулі
File → Project Structure → Modules → + → Import Module  
Додайте по черзі кожен `build.gradle`:
- catalog-service/build.gradle
- auth-service/build.gradle  
- cart-order-service/build.gradle
- payment-service/build.gradle

### 3. Запустіть кожен сервіс
Знайдіть і запустіть головний клас (зелена ▶):
- `CatalogServiceApplication.java`  → порт 8081
- `AuthServiceApplication.java`     → порт 8082
- `CartOrderServiceApplication.java`→ порт 8083
- `PaymentServiceApplication.java`  → порт 8084

### 4. Перевірте роботу
http://localhost:8081/api/catalog/health
http://localhost:8082/api/auth/health
http://localhost:8083/api/orders/health
http://localhost:8084/api/payments/health

### 5. React фронтенд
```
npx create-react-app frontend
cd frontend
# Замініть src/App.js на frontend-App.jsx
npm start  →  http://localhost:3000
```

## Тестові акаунти
| Role  | Email          | Password |
|-------|----------------|----------|
| Admin | admin@shop.com | admin123 |
| User  | user@shop.com  | user123  |
