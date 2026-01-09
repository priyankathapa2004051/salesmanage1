import express from "express";

import auth from "../middleware/authmiddleware.js";
import authorizeRoles from "../middleware/rolemiddleware.js";
import validate from "../middleware/validatemiddleware.js";

import {
  createProduct,
  updateProduct,
  deleteProduct,
  getProducts,
  getProductById,
} from "../controllers/productcontroller.js";

import {
  productSchema,
  updateProductSchema,
} from "../validator/product.validator.js";

const router = express.Router();

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @access  Manager only
 */
router.post(
  "/",
  auth,
  authorizeRoles("MANAGER"),
  validate(productSchema),
  createProduct
);

/**
 * @route   PUT /api/products/:id
 * @desc    Update product
 * @access  Manager only
 */
router.put(
  "/:id",
  auth,
  authorizeRoles("MANAGER"),
  validate(updateProductSchema),
  updateProduct
);

/**
 * @route   DELETE /api/products/:id
 * @desc    Soft delete product
 * @access  Manager only
 */
router.delete(
  "/:id",
  auth,
  authorizeRoles("MANAGER"),
  deleteProduct
);

/**
 * @route   GET /api/products
 * @desc    Get all products
 * @access  All authenticated users
 */
router.get("/", auth, getProducts);

/**
 * @route   GET /api/products/:id
 * @desc    Get single product
 * @access  All authenticated users
 */
router.get("/:id", auth, getProductById);

export default router;
