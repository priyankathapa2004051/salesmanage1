import express from "express";
import auth from "../middleware/authmiddleware.js";
import authorizeRoles from "../middleware/rolemiddleware.js";
import Order from "../models/ordermodel.js";

import {
  createOrder,
  createOrderWithProducts,
  assignCustomerToOrder,
  getMyOrders,
  getTeamOrders,
  getOrderById,
  approveOrder,
  rejectOrder,
  cancelOrder,
} from "../controllers/ordercontroller.js";

const router = express.Router();

/**
 * @route   POST /api/orders/create-with-products
 * @desc    Create order with multiple products and customer info
 * @access  Salesperson only
 */
router.post(
  "/create-with-products",
  auth,
  authorizeRoles("SALESPERSON"),
  createOrderWithProducts
);

/**
 * @route   POST /api/orders
 * @desc    Create order (single product)
 * @access  Salesperson only
 */
router.post(
  "/",
  auth,
  authorizeRoles("SALESPERSON"),
  createOrder
);

/**
 * @route   PATCH /api/orders/:id/assign-customer
 * @desc    Assign customer to order
 * @access  Salesperson only
 */
router.patch(
  "/:id/assign-customer",
  auth,
  authorizeRoles("SALESPERSON"),
  assignCustomerToOrder
);

/**
 * @route   GET /api/orders/debug
 * @desc    Debug endpoint to see all orders
 * @access  Authenticated users
 */
router.get(
  "/debug",
  auth,
  async (req, res) => {
    try {
      console.log('Debug endpoint called by user:', req.user.id, req.user.role);
      
      const allOrders = await Order.find({}).populate('customer').populate('salesperson').populate('products.product');
      const userOrders = await Order.find({ salesperson: req.user.id });
      const managerOrders = await Order.find({ manager: req.user.id });
      
      console.log('Found orders:', {
        total: allOrders.length,
        userAssalesperson: userOrders.length,
        userAsManager: managerOrders.length
      });
      
      res.json({
        success: true,
        user: {
          id: req.user.id,
          role: req.user.role,
          name: req.user.name
        },
        totalOrders: allOrders.length,
        userOrders: userOrders.length,
        managerOrders: managerOrders.length,
        allOrders: allOrders,
        userOrdersData: userOrders,
        managerOrdersData: managerOrders
      });
    } catch (error) {
      console.error('Debug endpoint error:', error);
      res.status(500).json({ error: error.message });
    }
  }
);

/**
 * @route   GET /api/orders/my
 * @desc    View own orders
 * @access  Manager | Salesperson | Customer (own orders only)
 */
router.get(
  "/my",
  auth,
  getMyOrders
);

/**
 * @route   GET /api/orders/team
 * @desc    View team orders
 * @access  Manager only
 */
router.get(
  "/team",
  auth,
  authorizeRoles("MANAGER"),
  getTeamOrders
);

/**
 * @route   PATCH /api/orders/:id/approve
 * @desc    Approve order
 * @access  Manager only
 */
router.patch(
  "/:id/approve",
  auth,
  authorizeRoles("MANAGER"),
  approveOrder
);

/**
 * @route   PATCH /api/orders/:id/reject
 * @desc    Reject order
 * @access  Manager only
 */
router.patch(
  "/:id/reject",
  auth,
  authorizeRoles("MANAGER"),
  rejectOrder
);

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order by ID
 * @access  Manager | Salesperson | Customer (own orders only)
 */
router.get(
  "/:id",
  auth,
  getOrderById
);

/**
 * @route   PATCH /api/orders/:id/cancel
 * @desc    Cancel order
 * @access  Manager | Salesperson | Customer (own order only)
 */
router.patch(
  "/:id/cancel",
  auth,
  authorizeRoles("MANAGER", "SALESPERSON", "CUSTOMER"),
  cancelOrder
);

export default router;
