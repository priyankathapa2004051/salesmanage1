import express from "express";
import auth from "../middleware/authmiddleware.js";
import authorizeRoles from "../middleware/rolemiddleware.js";
import {
  adjustStock,
  restoreStockForOrder,
  getStockMovements,
} from "../controllers/stockcontroller.js";

const router = express.Router();

/**
 * @route   POST /api/stock/adjust
 * @desc    Manually adjust product stock
 * @access  Manager only
 */
router.post(
  "/adjust",
  auth,
  authorizeRoles("MANAGER"),
  adjustStock
);

/**
 * @route   POST /api/stock/restore/:orderId
 * @desc    Restore stock for rejected/cancelled order
 * @access  Manager only
 */
router.post(
  "/restore/:orderId",
  auth,
  authorizeRoles("MANAGER"),
  restoreStockForOrder
);

/**
 * @route   GET /api/stock/movements
 * @desc    Get stock movement history
 * @access  Manager only
 */
router.get(
  "/movements",
  auth,
  authorizeRoles("MANAGER"),
  getStockMovements
);

export default router;