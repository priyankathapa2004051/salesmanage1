import express from "express";

import auth from "../middleware/authmiddleware.js";
import authorizeRoles from "../middleware/rolemiddleware.js";

import {
  getMyProfile,
  updateMyProfile,
  createSalesperson,
  getMySalespersons,
  disableSalesperson,
} from "../controllers/usercontroller.js";

const router = express.Router();

/**
 * @route   GET /api/users/me
 * @desc    View own profile
 * @access  Manager | Salesperson | Customer
 */
router.get("/me", auth, getMyProfile);

/**
 * @route   PUT /api/users/me
 * @desc    Update own profile
 * @access  Manager | Salesperson | Customer
 */
router.put("/me", auth, updateMyProfile);

/**
 * @route   POST /api/users/salesperson
 * @desc    Create a salesperson under manager
 * @access  Manager only
 */
router.post(
  "/salesperson",
  auth,
  authorizeRoles("MANAGER"),
  createSalesperson
);

/**
 * @route   GET /api/users/salespersons
 * @desc    Get all salespersons under logged-in manager
 * @access  Manager only
 */
router.get(
  "/salespersons",
  auth,
  authorizeRoles("MANAGER"),
  getMySalespersons
);

/**
 * @route   PATCH /api/users/salesperson/:id/disable
 * @desc    Disable a salesperson
 * @access  Manager only
 */
router.patch(
  "/salesperson/:id/disable",
  auth,
  authorizeRoles("MANAGER"),
  disableSalesperson
);

export default router;
