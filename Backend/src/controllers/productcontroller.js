import asyncHandler from "express-async-handler";
import Product from "../models/productmodel.js";

/**
 * @desc Create product
 * @route POST /api/products
 * @access Manager only
 */
export const createProduct = asyncHandler(async (req, res) => {
  // Add the manager's ID as createdBy
  const productData = {
    ...req.body,
    createdBy: req.user.id
  };

  const product = await Product.create(productData);

  res.status(201).json({
    success: true,
    data: product,
  });
});

/**
 * @desc Update product
 * @route PUT /api/products/:id
 * @access Manager only
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    req.body,
    { new: true, runValidators: true }
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

/**
 * @desc Soft delete product
 * @route DELETE /api/products/:id
 * @access Manager only
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});

/**
 * @desc Get all products
 * @route GET /api/products
 * @access Public
 */
export const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isDeleted: false });

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

/**
 * @desc Get single product by ID
 * @route GET /api/products/:id
 * @access Public
 */
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});
