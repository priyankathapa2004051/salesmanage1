// Product validation schemas using Joi (ES6)
import Joi from "joi";

export const productSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.min": "Product name must be at least 2 characters long",
      "string.max": "Product name cannot exceed 100 characters",
      "any.required": "Product name is required",
    }),

  description: Joi.string()
    .min(5)
    .max(500)
    .required()
    .messages({
      "string.min": "Description must be at least 5 characters long",
      "string.max": "Description cannot exceed 500 characters",
      "any.required": "Product description is required",
    }),

  price: Joi.number()
    .positive()
    .precision(2)
    .required()
    .messages({
      "number.positive": "Price must be a positive number",
      "any.required": "Product price is required",
    }),

  category: Joi.string()
    .valid(
      "Electronics",
      "Clothing",
      "Home & Garden",
      "Sports",
      "Books",
      "Health & Beauty",
      "Automotive",
      "Other"
    )
    .required()
    .messages({
      "any.only":
        "Category must be one of: Electronics, Clothing, Home & Garden, Sports, Books, Health & Beauty, Automotive, Other",
      "any.required": "Product category is required",
    }),

  stock: Joi.number()
    .integer()
    .min(0)
    .required()
    .messages({
      "number.integer": "Stock must be a whole number",
      "number.min": "Stock cannot be negative",
      "any.required": "Stock quantity is required",
    }),

  sku: Joi.string()
    .alphanum()
    .min(3)
    .max(20)
    .optional()
    .messages({
      "string.alphanum": "SKU must contain only letters and numbers",
      "string.min": "SKU must be at least 3 characters long",
      "string.max": "SKU cannot exceed 20 characters",
    }),

  brand: Joi.string()
    .min(2)
    .max(50)
    .optional(),

  tags: Joi.array()
    .items(Joi.string().min(2).max(30))
    .max(10)
    .optional(),

  isActive: Joi.boolean().default(true),
});

export const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  description: Joi.string().min(5).max(500).optional(),
  price: Joi.number().positive().precision(2).optional(),
  category: Joi.string().valid(
    "Electronics",
    "Clothing",
    "Home & Garden",
    "Sports",
    "Books",
    "Health & Beauty",
    "Automotive",
    "Other"
  ).optional(),
  stock: Joi.number().integer().min(0).optional(),
  sku: Joi.string().alphanum().min(3).max(20).optional(),
  brand: Joi.string().min(2).max(50).optional(),
  tags: Joi.array().items(Joi.string().min(2).max(30)).max(10).optional(),
  isActive: Joi.boolean().optional(),
});
