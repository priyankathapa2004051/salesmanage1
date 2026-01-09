import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    // Basic info
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // do not return password by default
    },

    role: {
      type: String,
      enum: ["MANAGER", "SALESPERSON", "CUSTOMER"],
      required: [true, "Role is required"],
    },

    // Manager → Salesperson relationship
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Account status
    isActive: {
      type: Boolean,
      default: true,
    },

    // Soft delete
    isDeleted: {
      type: Boolean,
      default: false,
    },

    // Optional fields
    phone: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// ==============================
// Compare entered password with hashed password
// ==============================
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
