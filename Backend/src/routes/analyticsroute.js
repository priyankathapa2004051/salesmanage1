import express from "express";
import auth from "../middleware/authmiddleware.js";
import authorizeRoles from "../middleware/rolemiddleware.js";
import {
  getAnalytics,
  getStockAnalytics,
} from "../controllers/analyticscontroller.js";

const router = express.Router();

/**
 * @route   GET /api/analytics
 * @desc    Get analytics data for manager's team
 * @access  Manager only
 */
router.get(
  "/",
  auth,
  authorizeRoles("MANAGER"),
  getAnalytics
);

/**
 * @route   GET /api/analytics/stock
 * @desc    Get stock analytics
 * @access  Manager only
 */
router.get(
  "/stock",
  auth,
  authorizeRoles("MANAGER"),
  getStockAnalytics
);

export default router;