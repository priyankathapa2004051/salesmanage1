import express from "express";
import auth from "../middleware/authmiddleware.js";
import authorizeRoles from "../middleware/rolemiddleware.js";
import {
  managerDashboard,
  salespersonDashboard,
  customerDashboard,
  salesAnalytics
} from "../controllers/dashboardcontroller.js";

const router = express.Router();

/**
 * MANAGER DASHBOARD
 * Access: Manager only
 */
router.get(
  "/manager",
  auth,
  authorizeRoles("MANAGER"),
  managerDashboard
);

/**
 * SALESPERSON DASHBOARD
 * Access: Salesperson only
 */
router.get(
  "/salesperson",
  auth,
  authorizeRoles("SALESPERSON"),
  salespersonDashboard
);

/**
 * CUSTOMER DASHBOARD
 * Access: Customer only
 */
router.get(
  "/customer",
  auth,
  authorizeRoles("CUSTOMER"),
  customerDashboard
);

/**
 * SALES ANALYTICS
 * Access: Manager only
 */
router.get(
  "/analytics",
  auth,
  authorizeRoles("MANAGER"),
  salesAnalytics
);

export default router;
