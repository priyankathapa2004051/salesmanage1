import asyncHandler from "express-async-handler";
import Order from "../models/ordermodel.js";
import User from "../models/usermodel.js";
import Product from "../models/productmodel.js";

// ---------------------
// MANAGER DASHBOARD
// ---------------------
export const managerDashboard = asyncHandler(async (req, res) => {
  const managerId = req.user.id;

  const totalSalespersons = await User.countDocuments({
    manager: managerId,
    role: "salesperson",
  });

  const totalOrders = await Order.countDocuments({ manager: managerId });
  const totalProducts = await Product.countDocuments();

  const pendingOrders = await Order.countDocuments({
    manager: managerId,
    status: "PENDING",
  });

  const approvedOrders = await Order.countDocuments({
    manager: managerId,
    status: "APPROVED",
  });

  const rejectedOrders = await Order.countDocuments({
    manager: managerId,
    status: "REJECTED",
  });

  res.status(200).json({
    success: true,
    dashboard: {
      totalSalespersons,
      totalOrders,
      totalProducts,
      pendingOrders,
      approvedOrders,
      rejectedOrders,
    },
  });
});

// ---------------------
// SALESPERSON DASHBOARD
// ---------------------
export const salespersonDashboard = asyncHandler(async (req, res) => {
  const salespersonId = req.user.id;

  const totalOrders = await Order.countDocuments({
    salesperson: salespersonId,
  });

  const pendingOrders = await Order.countDocuments({
    salesperson: salespersonId,
    status: "PENDING",
  });

  const approvedOrders = await Order.countDocuments({
    salesperson: salespersonId,
    status: "APPROVED",
  });

  const rejectedOrders = await Order.countDocuments({
    salesperson: salespersonId,
    status: "REJECTED",
  });

  res.status(200).json({
    success: true,
    dashboard: {
      totalOrders,
      pendingOrders,
      approvedOrders,
      rejectedOrders,
    },
  });
});

// ---------------------
// CUSTOMER DASHBOARD
// ---------------------
export const customerDashboard = asyncHandler(async (req, res) => {
  const customerId = req.user.id;

  const totalOrders = await Order.countDocuments({
    customer: customerId,
  });

  const pendingOrders = await Order.countDocuments({
    customer: customerId,
    status: "PENDING",
  });

  const approvedOrders = await Order.countDocuments({
    customer: customerId,
    status: "APPROVED",
  });

  const rejectedOrders = await Order.countDocuments({
    customer: customerId,
    status: "REJECTED",
  });

  res.status(200).json({
    success: true,
    dashboard: {
      totalOrders,
      pendingOrders,
      approvedOrders,
      rejectedOrders,
    },
  });
});

// ---------------------
// SALES ANALYTICS (MANAGER)
// ---------------------
export const salesAnalytics = asyncHandler(async (req, res) => {
  const analytics = await Order.aggregate([
    { $match: { status: "APPROVED" } },
    {
      $group: {
        _id: "$product",
        totalQuantity: { $sum: "$quantity" },
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "product",
      },
    },
    { $unwind: "$product" },
    {
      $project: {
        _id: 0,
        productName: "$product.name",
        totalQuantity: 1,
      },
    },
  ]);

  res.status(200).json({
    success: true,
    analytics,
  });
});
