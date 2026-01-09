# Sales Management System

A full-stack sales management application with React frontend and Node.js backend.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup
```bash
cd Backend
npm install
npm run dev
```
Backend runs on: http://localhost:8080

### Frontend Setup
```bash
cd Frontend/salesui
npm install
npm run dev
```
Frontend runs on: http://localhost:3002

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh JWT token

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update current user profile
- `POST /api/users/salesperson` - Create salesperson (Manager only)
- `GET /api/users/salespersons` - Get team salespersons (Manager only)
- `PATCH /api/users/salesperson/:id/disable` - Disable salesperson (Manager only)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Manager only)
- `PUT /api/products/:id` - Update product (Manager only)
- `DELETE /api/products/:id` - Delete product (Manager only)

### Orders
- `POST /api/orders` - Create order (Salesperson only)
- `GET /api/orders/my` - Get my orders
- `GET /api/orders/team` - Get team orders (Manager only)
- `PATCH /api/orders/:id/assign-customer` - Assign customer to order
- `PATCH /api/orders/:id/approve` - Approve order (Manager only)
- `PATCH /api/orders/:id/reject` - Reject order (Manager only)
- `PATCH /api/orders/:id/cancel` - Cancel order

### Dashboard
- `GET /api/dashboard/manager` - Manager dashboard stats
- `GET /api/dashboard/salesperson` - Salesperson dashboard stats
- `GET /api/dashboard/customer` - Customer dashboard stats
- `GET /api/dashboard/analytics` - Sales analytics (Manager only)

## 👥 User Roles

### MANAGER
- Can create and manage salespersons
- Can create, update, and delete products
- Can approve/reject orders
- Can view team performance and analytics
- Full access to dashboard and reports

### SALESPERSON
- Works under a manager
- Can create orders for customers
- Can view own orders and performance
- Can assign customers to orders
- Limited dashboard access

### CUSTOMER
- Can self-register
- Can view own orders
- Can cancel own orders
- Basic dashboard with order history

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:
- Tokens are stored in localStorage on the frontend
- All protected routes require `Authorization: Bearer <token>` header
- Tokens expire in 24 hours (configurable)
- Role-based access control is implemented

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: Enum ['MANAGER', 'SALESPERSON', 'CUSTOMER'],
  manager: ObjectId (for salespersons),
  isActive: Boolean,
  isDeleted: Boolean
}
```

### Product Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  sku: String (unique),
  brand: String,
  tags: [String],
  isActive: Boolean,
  isDeleted: Boolean
}
```

### Order Model
```javascript
{
  product: ObjectId,
  customer: ObjectId,
  salesperson: ObjectId,
  manager: ObjectId,
  quantity: Number,
  status: Enum ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'],
  totalAmount: Number
}
```

## 🧪 Testing

### API Testing
1. Visit http://localhost:8080/test.html for a simple API test interface
2. Use Postman with the provided endpoints
3. Run the connection test: `node test-connection.js`

### Sample API Calls

#### Register Manager
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Manager",
    "email": "manager@example.com",
    "password": "password123",
    "role": "MANAGER"
  }'
```

#### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "manager@example.com",
    "password": "password123"
  }'
```

#### Create Product (with token)
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Sample Product",
    "description": "This is a sample product for testing",
    "price": 99.99,
    "category": "Electronics",
    "stock": 100,
    "sku": "PROD001",
    "brand": "SampleBrand"
  }'
```

## 🔧 Configuration

### Environment Variables (.env)
```
PORT=8080
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=24h
mongourl=mongodb://localhost:27017/salesmanagement
```

### Frontend Configuration
- Vite proxy configuration automatically forwards `/api` requests to backend
- API base URL: `http://localhost:8080/api`
- Frontend port: 3002 (auto-assigned if 3000/3001 are busy)

## 🚨 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Backend is configured to accept requests from localhost:3000, 3001, and 3002
   - If frontend runs on different port, update CORS config in `Backend/src/app.js`

2. **MongoDB Connection**
   - Ensure MongoDB is running locally on port 27017
   - Or update `mongourl` in .env file for remote MongoDB

3. **Port Conflicts**
   - Backend: Change PORT in .env file
   - Frontend: Vite will auto-assign available port

4. **Module Import Errors**
   - Backend uses ES6 modules (`"type": "module"` in package.json)
   - All imports use `.js` extensions

## 📁 Project Structure

```
Salesmanagement/
├── Backend/
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth, validation, error handling
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Constants and utilities
│   │   ├── validator/      # Input validation schemas
│   │   └── app.js          # Express app configuration
│   ├── public/             # Static files
│   ├── .env                # Environment variables
│   ├── index.js            # Server entry point
│   └── package.json
├── Frontend/
│   └── salesui/
│       ├── src/
│       │   ├── components/ # React components
│       │   ├── pages/      # Page components
│       │   ├── services/   # API service functions
│       │   ├── hooks/      # Custom React hooks
│       │   ├── utils/      # Utility functions
│       │   └── app/        # Redux store and slices
│       ├── public/
│       ├── vite.config.js  # Vite configuration
│       └── package.json
└── README.md
```

## 🎯 Next Steps

1. **Testing**: Add comprehensive unit and integration tests
2. **Deployment**: Configure for production deployment
3. **Features**: Add more advanced features like reporting, notifications
4. **Security**: Implement rate limiting, input sanitization
5. **UI/UX**: Enhance frontend design and user experience

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Test with the provided test interface
4. Check server logs for detailed error messages