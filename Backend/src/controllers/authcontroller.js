import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/usermodel.js";

/**
 * Generate JWT Token
 */
export const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

/**
 * @desc Register user
 * @route POST /api/auth/register
 * @access Public
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role, manager } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required (name, email, password, role)",
      });
    }

    // Validate role
    const validRoles = ["MANAGER", "SALESPERSON", "CUSTOMER"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. Must be MANAGER, SALESPERSON, or CUSTOMER",
      });
    }

    // If role is SALESPERSON, manager is required
    if (role === "SALESPERSON" && !manager) {
      return res.status(400).json({
        success: false,
        message: "Manager is required for SALESPERSON role",
      });
    }

    // If manager is provided, validate it exists and is a MANAGER
    if (manager) {
      const managerUser = await User.findById(manager);
      if (!managerUser || managerUser.role !== "MANAGER") {
        return res.status(400).json({
          success: false,
          message: "Invalid manager ID or manager not found",
        });
      }
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password manually
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
      role,
    };

    // Add manager if provided
    if (manager) {
      userData.manager = manager;
    }

    const user = await User.create(userData);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Login user
 * @route POST /api/auth/login
 * @access Public
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    if (!user.isActive || user.isDeleted) {
      return res.status(403).json({
        success: false,
        message: "Account inactive or disabled",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Logout user (JWT based)
 */
export const logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

/**
 * @desc Refresh JWT Token
 */
export const refreshToken = async (req, res, next) => {
  try {
    const user = req.user;

    res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      data: {
        id: user.id,
        role: user.role,
        token: generateToken(user),
      },
    });
  } catch (error) {
    next(error);
  }
};
