import bcrypt from "bcryptjs";
import asyncHandler from "express-async-handler";
import User from "../models/usermodel.js";

// ===============================
// GET MY PROFILE
// ===============================
export const getMyProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// ===============================
// UPDATE MY PROFILE
// ===============================
export const updateMyProfile = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const updateData = {};
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (password) {
    updateData.password = await bcrypt.hash(password, 10);
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    updateData,
    { new: true, runValidators: true }
  ).select("-password");

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: updatedUser,
  });
});

// ===============================
// CREATE SALESPERSON (Manager)
// ===============================
export const createSalesperson = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const salesperson = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "SALESPERSON",
    manager: req.user.id,
    isActive: true,
  });

  res.status(201).json({
    success: true,
    message: "Salesperson created successfully",
    data: {
      id: salesperson._id,
      name: salesperson.name,
      email: salesperson.email,
      role: salesperson.role,
    },
  });
});

// ===============================
// GET MY SALESPERSONS (Manager)
// ===============================
export const getMySalespersons = asyncHandler(async (req, res) => {
  const salespersons = await User.find({
    manager: req.user.id,
    role: "SALESPERSON",
    isDeleted: { $ne: true },
  })
    .select("-password")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: salespersons.length,
    data: salespersons,
  });
});

// ===============================
// DISABLE SALESPERSON (Manager)
// ===============================
export const disableSalesperson = asyncHandler(async (req, res) => {
  const { id } = req.params; // ✅ FIXED

  const salesperson = await User.findOne({
    _id: id,
    manager: req.user.id,
    role: "SALESPERSON",
  });

  if (!salesperson) {
    return res.status(404).json({
      success: false,
      message: "Salesperson not found or unauthorized",
    });
  }

  salesperson.isActive = false;
  await salesperson.save();

  res.status(200).json({
    success: true,
    message: "Salesperson disabled successfully",
  });
});
