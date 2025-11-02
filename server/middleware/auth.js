// server/middleware/auth.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    // ✅ Extract token from Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    } else if (
      req.headers.Authorization &&
      req.headers.Authorization.startsWith("Bearer ")
    ) {
      token = req.headers.Authorization.split(" ")[1];
    }

    // ❌ No token provided
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    // ✅ Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded?.id) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid token payload" });
    }

    // ✅ Fetch user from DB
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }

    // ✅ Attach user object to request
    req.user = user;
    next();
  } catch (error) {
    console.error("🔒 Auth middleware error:", error.message);

    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ success: false, message: "Token expired, please login again" });
    }

    return res
      .status(401)
      .json({ success: false, message: "Unauthorized access" });
  }
};
