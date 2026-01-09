import jwt from "jsonwebtoken";
import User from "../models/usermodel.js";

/**
 * Authentication Middleware
 * - Verifies JWT
 * - Attaches logged-in user to req.user
 */
const auth = async (req, res, next) => {
  try {
    // 1️⃣ Check Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token missing",
      });
    }

    // 2️⃣ Extract token
    const token = authHeader.split(" ")[1];

    // 3️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Fetch user from DB
    const user = await User.findById(decoded.id).select("-password");

    if (!user || user.isDeleted || user.isActive === false) {
      return res.status(401).json({
        success: false,
        message: "User not authorized",
      });
    }

    // 5️⃣ Attach user info to request
    req.user = {
      id: user._id.toString(),
      role: user.role,
      manager: user.manager || null,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default auth;
