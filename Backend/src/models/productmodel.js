import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // Product basic info
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    sku: {
      type: String,
      unique: true,
      uppercase: true,
      trim: true,
      sparse: true, // allows multiple docs without SKU
    },

    // Product pricing
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },

    // Inventory management
    stock: {
      type: Number,
      required: true,
      min: [0, "Stock cannot be negative"],
      default: 0,
    },

    // Product availability
    isActive: {
      type: Boolean,
      default: true,
    },

    // Category (optional)
    category: {
      type: String,
      trim: true,
      default: "",
    },

    // Created by Manager
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Product creator is required"],
    },

    // Soft delete
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

// Optional: Add indexes for faster queries
productSchema.index({ name: 1 });


const Product = mongoose.model("Product", productSchema);

export default Product;
