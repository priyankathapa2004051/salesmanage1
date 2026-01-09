# 📚 Sales Management Application - User Guide

## 🚀 Getting Started

### Step 1: Start the Application
1. **Start Backend Server**:
   ```bash
   cd Salesmanagement/Backend
   npm run dev
   ```
   Backend will run on: http://localhost:8080

2. **Start Frontend Application**:
   ```bash
   cd Salesmanagement/Frontend/salesui
   npm run dev
   ```
   Frontend will run on: http://localhost:3002

### Step 2: Access the Application
- **Main Application**: http://localhost:3002
- **API Test Interface**: http://localhost:8080/test.html

## 👥 User Roles & Permissions

### 🏢 MANAGER
**Capabilities:**
- Create and manage salespersons
- Create, update, and delete products
- Approve/reject orders from salespersons
- View team performance and analytics
- Access all dashboard features

### 💼 SALESPERSON
**Capabilities:**
- Create orders for customers
- Assign customers to orders
- View own orders and performance
- Work under a specific manager
- Limited dashboard access

### 🛒 CUSTOMER
**Capabilities:**
- Self-register in the system
- View own order history
- Cancel own orders
- Basic dashboard with order status

## 📋 Complete Workflow Guide

### Phase 1: Initial Setup (Manager)

#### 1.1 Register as Manager
1. Go to http://localhost:3002
2. Click "Register" or go to http://localhost:3002/register
3. Fill in the form:
   ```
   Name: John Manager
   Email: manager@company.com
   Password: password123
   Role: MANAGER
   ```
4. Click "Register"
5. You'll be redirected to login

#### 1.2 Login as Manager
1. Go to http://localhost:3002/login
2. Enter credentials:
   ```
   Email: manager@company.com
   Password: password123
   ```
3. Click "Login"
4. You'll be redirected to Manager Dashboard

#### 1.3 Create Products (Manager Only)
1. From Manager Dashboard, go to "Products" section
2. Click "Add New Product"
3. Fill product details:
   ```
   Name: Laptop Pro 15
   Description: High-performance laptop for professionals
   Price: 1299.99
   Category: Electronics
   Stock: 50
   SKU: LAP001
   Brand: TechBrand
   ```
4. Click "Create Product"
5. Repeat for more products

#### 1.4 Create Salespersons (Manager Only)
1. From Manager Dashboard, go to "Team" section
2. Click "Add Salesperson"
3. Fill salesperson details:
   ```
   Name: Alice Sales
   Email: alice@company.com
   Password: password123
   Role: SALESPERSON (auto-selected)
   ```
4. Click "Create Salesperson"
5. The salesperson will be assigned to you as manager

### Phase 2: Sales Operations (Salesperson)

#### 2.1 Login as Salesperson
1. Go to http://localhost:3002/login
2. Enter salesperson credentials:
   ```
   Email: alice@company.com
   Password: password123
   ```
3. You'll be redirected to Salesperson Dashboard

#### 2.2 Register Customers (or customers self-register)
**Option A: Customer Self-Registration**
1. Customer goes to http://localhost:3002/register
2. Fills form with role "CUSTOMER"

**Option B: Salesperson assists customer registration**
1. Use the test interface at http://localhost:8080/test.html
2. Register customer with role "CUSTOMER"

#### 2.3 Create Orders (Salesperson)
1. From Salesperson Dashboard, go to "Orders" section
2. Click "Create New Order"
3. Fill order details:
   ```
   Customer: Select from dropdown
   Product: Select from available products
   Quantity: 2
   ```
4. Click "Create Order"
5. Order status will be "PENDING" (waiting for manager approval)

### Phase 3: Order Management (Manager)

#### 3.1 Review Pending Orders
1. Login as Manager
2. Go to "Team Orders" section
3. View all pending orders from your salespersons
4. Review order details

#### 3.2 Approve/Reject Orders
1. Click on a pending order
2. Choose action:
   - **Approve**: Order moves to "APPROVED" status
   - **Reject**: Order moves to "REJECTED" status
3. Approved orders can proceed to fulfillment

### Phase 4: Customer Experience

#### 4.1 Customer Login
1. Go to http://localhost:3002/login
2. Enter customer credentials
3. Access Customer Dashboard

#### 4.2 View Order History
1. From Customer Dashboard
2. View all personal orders
3. See order status (PENDING, APPROVED, REJECTED, CANCELLED)

#### 4.3 Cancel Orders (if needed)
1. From order history
2. Click "Cancel" on eligible orders
3. Order status changes to "CANCELLED"

## 🔧 API Testing with Postman

### Setup Postman Collection

#### 1. Register Manager
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "name": "Test Manager",
  "email": "testmanager@example.com",
  "password": "password123",
  "role": "MANAGER"
}
```

#### 2. Login and Get Token
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "testmanager@example.com",
  "password": "password123"
}
```
**Save the token from response for next requests**

#### 3. Create Product (Manager)
```
POST http://localhost:8080/api/products
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "Sample Product",
  "description": "This is a test product",
  "price": 99.99,
  "category": "Electronics",
  "stock": 100,
  "sku": "PROD001",
  "brand": "TestBrand"
}
```

#### 4. Get All Products
```
GET http://localhost:8080/api/products
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 5. Create Salesperson (Manager)
```
POST http://localhost:8080/api/users/salesperson
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "Test Salesperson",
  "email": "testsales@example.com",
  "password": "password123"
}
```

## 🎯 Common Use Cases

### Use Case 1: New Product Launch
1. **Manager**: Creates new product in system
2. **Manager**: Notifies salesperson team
3. **Salesperson**: Creates orders for interested customers
4. **Manager**: Reviews and approves orders
5. **System**: Tracks order fulfillment

### Use Case 2: Sales Performance Tracking
1. **Manager**: Views dashboard analytics
2. **Manager**: Checks individual salesperson performance
3. **Manager**: Reviews team order statistics
4. **Salesperson**: Views personal performance metrics

### Use Case 3: Customer Order Management
1. **Customer**: Places order through salesperson
2. **Salesperson**: Creates order in system
3. **Manager**: Reviews and approves order
4. **Customer**: Receives order confirmation
5. **Customer**: Tracks order status

## 🛠️ Advanced Features

### Dashboard Analytics
- **Manager Dashboard**: Team performance, sales metrics, order analytics
- **Salesperson Dashboard**: Personal sales, order status, customer interactions
- **Customer Dashboard**: Order history, status tracking

### Role-Based Security
- JWT token authentication
- Role-based route protection
- Secure API endpoints
- Session management

### Data Validation
- Input validation on all forms
- Server-side validation
- Error handling and user feedback
- Data integrity checks

## 🚨 Troubleshooting

### Common Issues & Solutions

#### 1. Login Issues
**Problem**: Can't login
**Solution**: 
- Check email/password combination
- Ensure user is registered
- Check if account is active

#### 2. Permission Denied
**Problem**: "Access denied" errors
**Solution**:
- Verify user role permissions
- Check if JWT token is valid
- Ensure correct role for the action

#### 3. Order Creation Fails
**Problem**: Can't create orders
**Solution**:
- Ensure products exist in system
- Verify customer is registered
- Check salesperson has manager assigned

#### 4. API Connection Issues
**Problem**: Frontend can't connect to backend
**Solution**:
- Ensure backend is running on port 8080
- Check CORS configuration
- Verify API endpoints are correct

## 📊 Sample Data for Testing

### Test Users
```javascript
// Manager
{
  "name": "John Manager",
  "email": "manager@test.com",
  "password": "password123",
  "role": "MANAGER"
}

// Salesperson
{
  "name": "Alice Sales",
  "email": "sales@test.com", 
  "password": "password123",
  "role": "SALESPERSON"
}

// Customer
{
  "name": "Bob Customer",
  "email": "customer@test.com",
  "password": "password123", 
  "role": "CUSTOMER"
}
```

### Test Products
```javascript
[
  {
    "name": "Laptop Pro 15",
    "description": "High-performance laptop",
    "price": 1299.99,
    "category": "Electronics",
    "stock": 50,
    "sku": "LAP001",
    "brand": "TechBrand"
  },
  {
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse",
    "price": 29.99,
    "category": "Electronics", 
    "stock": 200,
    "sku": "MOU001",
    "brand": "TechBrand"
  }
]
```

## 🎉 Success Metrics

Your application is working correctly when you can:
- ✅ Register users with different roles
- ✅ Login and access role-specific dashboards
- ✅ Create and manage products (Manager)
- ✅ Create salespersons under managers
- ✅ Create orders (Salesperson)
- ✅ Approve/reject orders (Manager)
- ✅ View order history (Customer)
- ✅ Access analytics and reports

## 📞 Need Help?

1. **Check Server Status**: Ensure both backend (port 8080) and frontend (port 3002) are running
2. **Review Logs**: Check console logs for error messages
3. **Test API**: Use http://localhost:8080/test.html for API testing
4. **Verify Database**: Ensure MongoDB is connected and running
5. **Check Documentation**: Review API endpoints in README.md

Happy selling! 🚀