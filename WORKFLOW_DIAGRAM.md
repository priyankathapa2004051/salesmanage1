# 📊 Sales Management System - Workflow Diagram

## 🔄 Complete Business Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SALES MANAGEMENT WORKFLOW                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   MANAGER   │    │ SALESPERSON │    │  CUSTOMER   │
│             │    │             │    │             │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │
       │                  │                  │
┌──────▼──────┐          │                  │
│ 1. Register │          │                  │
│   & Login   │          │                  │
└──────┬──────┘          │                  │
       │                  │                  │
┌──────▼──────┐          │                  │
│ 2. Create   │          │                  │
│  Products   │          │                  │
└──────┬──────┘          │                  │
       │                  │                  │
┌──────▼──────┐          │                  │
│ 3. Create   │          │                  │
│Salespersons │          │                  │
└──────┬──────┘          │                  │
       │                  │                  │
       │           ┌──────▼──────┐          │
       │           │ 4. Login as │          │
       │           │ Salesperson │          │
       │           └──────┬──────┘          │
       │                  │                  │
       │                  │           ┌──────▼──────┐
       │                  │           │ 5. Customer │
       │                  │           │  Register   │
       │                  │           └──────┬──────┘
       │                  │                  │
       │           ┌──────▼──────┐          │
       │           │ 6. Create   │◄─────────┘
       │           │   Orders    │
       │           └──────┬──────┘
       │                  │
┌──────▼──────┐          │
│ 7. Review   │◄─────────┘
│   Orders    │
└──────┬──────┘
       │
┌──────▼──────┐
│ 8. Approve/ │
│Reject Orders│
└──────┬──────┘
       │
       │           ┌─────────────┐
       └──────────►│ 9. Order   │
                   │ Fulfillment │
                   └─────────────┘
```

## 🎭 Role-Based Actions

### 👑 MANAGER Actions
```
┌─────────────────────────────────────────┐
│              MANAGER ACTIONS            │
├─────────────────────────────────────────┤
│ ✅ Register & Login                     │
│ ✅ Create/Update/Delete Products        │
│ ✅ Create Salespersons                  │
│ ✅ View Team Performance                │
│ ✅ Approve/Reject Orders                │
│ ✅ View Analytics & Reports             │
│ ✅ Manage Team Settings                 │
└─────────────────────────────────────────┘
```

### 💼 SALESPERSON Actions
```
┌─────────────────────────────────────────┐
│           SALESPERSON ACTIONS           │
├─────────────────────────────────────────┤
│ ✅ Login (created by Manager)           │
│ ✅ View Products                        │
│ ✅ Create Orders for Customers          │
│ ✅ Assign Customers to Orders           │
│ ✅ View Own Orders                      │
│ ✅ View Personal Performance            │
│ ✅ Update Profile                       │
└─────────────────────────────────────────┘
```

### 🛒 CUSTOMER Actions
```
┌─────────────────────────────────────────┐
│             CUSTOMER ACTIONS            │
├─────────────────────────────────────────┤
│ ✅ Self-Register & Login                │
│ ✅ View Order History                   │
│ ✅ Cancel Own Orders                    │
│ ✅ View Order Status                    │
│ ✅ Update Profile                       │
│ ✅ Basic Dashboard Access               │
└─────────────────────────────────────────┘
```

## 📋 Order Lifecycle

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   PENDING   │───►│  APPROVED   │───►│ PROCESSING  │
│             │    │             │    │             │
└─────┬───────┘    └─────────────┘    └─────┬───────┘
      │                                      │
      │            ┌─────────────┐          │
      └───────────►│  REJECTED   │          │
                   │             │          │
                   └─────────────┘          │
                                            │
┌─────────────┐    ┌─────────────┐         │
│ CANCELLED   │◄───│   SHIPPED   │◄────────┘
│             │    │             │
└─────────────┘    └─────┬───────┘
                         │
                   ┌─────▼───────┐
                   │  DELIVERED  │
                   │             │
                   └─────────────┘
```

## 🔐 Authentication Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   REGISTER  │───►│    LOGIN    │───►│ GET TOKEN   │
│             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────┬───────┘
                                            │
┌─────────────┐    ┌─────────────┐         │
│   LOGOUT    │◄───│ DASHBOARD   │◄────────┘
│             │    │             │
└─────────────┘    └─────────────┘
```

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                         │
│                  http://localhost:3002                      │
├─────────────────────────────────────────────────────────────┤
│ • React Components                                          │
│ • Redux Store (Auth State)                                  │
│ • React Router (Navigation)                                 │
│ • Axios (API Calls)                                         │
│ • Tailwind CSS (Styling)                                    │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTP Requests
                      │ /api/* → Backend
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Node.js)                         │
│                  http://localhost:8080                      │
├─────────────────────────────────────────────────────────────┤
│ • Express.js Server                                         │
│ • JWT Authentication                                        │
│ • Role-based Authorization                                  │
│ • Input Validation (Joi)                                    │
│ • Error Handling                                            │
└─────────────────────┬───────────────────────────────────────┘
                      │ Database Operations
                      │ Mongoose ODM
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB)                        │
│                mongodb://localhost:27017                    │
├─────────────────────────────────────────────────────────────┤
│ • Users Collection                                          │
│ • Products Collection                                       │
│ • Orders Collection                                         │
│ • Sales Performance Collection                              │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 API Request Flow

```
Frontend Component
       │
       ▼
Service Function (auth.service.js)
       │
       ▼
Axios Instance (api.js)
       │
       ▼ HTTP Request
Backend Route (authroute.js)
       │
       ▼
Middleware (auth, validation)
       │
       ▼
Controller (authcontroller.js)
       │
       ▼
Model (usermodel.js)
       │
       ▼
MongoDB Database
       │
       ▼ Response
Controller → Route → Frontend
```

## 🎯 Key Integration Points

1. **Authentication**: JWT tokens stored in localStorage
2. **Authorization**: Role-based middleware on backend routes
3. **Data Flow**: Redux store manages frontend state
4. **API Communication**: Axios with interceptors for auth
5. **Error Handling**: Centralized error management
6. **Validation**: Client-side and server-side validation
7. **Security**: CORS, input sanitization, password hashing

This workflow ensures secure, role-based access to all system features while maintaining data integrity and user experience.