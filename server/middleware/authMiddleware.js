const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  try {
    // ==========================================
    // Check Authorization Header
    // ==========================================

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      console.log("\n========== AUTH DEBUG ==========");
      console.log("Authorization Header:", req.headers.authorization);
      console.log("Received Token:", token);
      console.log("JWT_SECRET:", process.env.JWT_SECRET);

      // ==========================================
      // Verify Token
      // ==========================================

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      console.log("Decoded Token:", decoded);

      // ==========================================
      // Find User
      // ==========================================

      const user = await User.findById(decoded.id).select("-password");

      console.log("User Found:", user);

      if (!user) {
        console.log("❌ User not found in database");

        return res.status(401).json({
          message: "User not found",
        });
      }

      req.user = user;

      console.log("✅ Authentication Successful");
      console.log("================================\n");

      next();

    } else {
      console.log("❌ No Authorization Header");

      return res.status(401).json({
        message: "Not authorized, no token",
      });
    }

  } catch (error) {
    console.log("\n========== JWT ERROR ==========");
    console.error(error);
    console.log("================================\n");

    return res.status(401).json({
      message: error.message,
    });
  }
};

module.exports = {
  protect,
};