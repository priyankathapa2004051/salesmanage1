# ⚡ Quick Start Checklist

## 🏃‍♂️ 5-Minute Setup

### ✅ Step 1: Start Servers
```bash
# Terminal 1 - Backend
cd Salesmanagement/Backend
npm run dev

# Terminal 2 - Frontend  
cd Salesmanagement/Frontend/salesui
npm run dev
```

### ✅ Step 2: Access Application
- **Frontend**: http://localhost:3002
- **API Test**: http://localhost:8080/test.html

### ✅ Step 3: Create First Manager
1. Go to http://localhost:3002/register
2. Fill form:
   - Name: `Test Manager`
   - Email: `manager@test.com`
   - Password: `password123`
   - Role: `MANAGER`
3. Click Register → Login

### ✅ Step 4: Create First Product
1. Login as Manager
2. Go to Products section
3. Add product:
   - Name: `Test Laptop`
   - Description: `High-performance laptop for testing`
   - Price: `999.99`
   - Category: `Electronics`
   - Stock: `10`
   - SKU: `TEST001`
   - Brand: `TestBrand`

### ✅ Step 5: Create Salesperson
1. From Manager Dashboard
2. Go to Team section
3. Add salesperson:
   - Name: `Test Sales`
   - Email: `sales@test.com`
   - Password: `password123`

### ✅ Step 6: Test Complete Flow
1. **Logout** from Manager account
2. **Login** as Salesperson (`sales@test.com`)
3. **Create Order** for a customer
4. **Logout** and **Login** back as Manager
5. **Approve** the order

## 🎯 Test URLs

| Purpose | URL |
|---------|-----|
| Main App | http://localhost:3002 |
| API Test | http://localhost:8080/test.html |
| Health Check | http://localhost:8080/api/health |
| Backend Root | http://localhost:8080 |

## 🔑 Test Credentials

After setup, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Manager | manager@test.com | password123 |
| Salesperson | sales@test.com | password123 |

## 🚀 You're Ready!

Your Sales Management System is now operational. Check the full USER_GUIDE.md for detailed workflows and advanced features.