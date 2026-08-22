const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile,
  uploadAvatar,
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// =====================================
// User Profile Routes
// =====================================

// Get logged-in user's profile
router.get("/profile", protect, getProfile);

// Update logged-in user's profile
router.put("/profile", protect, updateProfile);

// Upload profile picture
router.post(
  "/avatar",
  protect,
  upload.single("avatar"),
  uploadAvatar
);

module.exports = router;