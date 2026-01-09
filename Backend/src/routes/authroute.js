import express from "express";
import {
  register,
  login,
  logout,
  refreshToken,
} from "../controllers/authcontroller.js";

import auth from "../middleware/authmiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register Manager / Salesperson / Customer
 * @access  Public
 */
router.post("/register", register);

/**
 * @route   POST /api/auth/login
 * @desc    Login user (all roles)
 * @access  Public
 */
router.post("/login", login);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 * @access  Private (any authenticated user)
 */
router.post("/logout", auth, logout);

/**
 * @route   POST /api/auth/refresh-token
 * @desc    Refresh access token
 * @access  Private (any authenticated user)
 */
router.post("/refresh-token", auth, refreshToken);

export default router;
