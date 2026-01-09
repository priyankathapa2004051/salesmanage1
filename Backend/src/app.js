import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";      // note the .js extension
import errorHandler from "./middleware/errormiddleware.js";
 // adjust path if needed
import authRoutes from "./routes/authroute.js";         // note .js
import productRoutes from "./routes/productroute.js";   // note .js
import userRoutes from "./routes/userroute.js";         // note .js
import orderRoutes from "./routes/orderroute.js";       // note .js
import dashboardRoutes from "./routes/dashboardroute.js"; // note .js
import analyticsRoutes from "./routes/analyticsroute.js"; // note .js
import stockRoutes from "./routes/stockroute.js";       // note .js

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001', 'http://127.0.0.1:3002'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/stock", stockRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Sales Management API is running!",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
    },
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
    timestamp: new Date().toISOString(),
  });
});

// 404 handler – must be after all routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handling middleware – must be last
app.use(errorHandler);
export default app;
