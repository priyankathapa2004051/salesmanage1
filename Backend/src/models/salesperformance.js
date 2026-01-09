import mongoose from "mongoose";

const salesPerformanceSchema = new mongoose.Schema(
  {
    // Salesperson whose performance is tracked
    salesperson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Salesperson is required"],
      index: true,
    },

    // Manager of the salesperson
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Manager is required"],
    },

    // Time period (monthly analytics)
    month: {
      type: Number, // 1 - 12
      required: [true, "Month is required"],
      min: [1, "Month must be between 1 and 12"],
      max: [12, "Month must be between 1 and 12"],
    },

    year: {
      type: Number,
      required: [true, "Year is required"],
    },

    // Performance metrics
    totalOrders: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalRevenue: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalUnitsSold: {
      type: Number,
      default: 0,
      min: 0,
    },

    approvedOrders: {
      type: Number,
      default: 0,
      min: 0,
    },

    rejectedOrders: {
      type: Number,
      default: 0,
      min: 0,
    },

    cancelledOrders: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Optional KPIs
    target: {
      type: Number,
      default: 0,
      min: 0,
    },

    achievementPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure one record per salesperson per month/year
salesPerformanceSchema.index(
  { salesperson: 1, month: 1, year: 1 },
  { unique: true }
);

// Optional: index for manager-based queries
salesPerformanceSchema.index({ manager: 1, month: 1, year: 1 });

const SalesPerformance = mongoose.model(
  "SalesPerformance",
  salesPerformanceSchema
);

export default SalesPerformance;
