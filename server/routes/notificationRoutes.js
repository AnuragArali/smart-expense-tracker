const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getNotifications,
  createNotification,
  markAsRead,
  markAllRead,
  deleteNotification,
  deleteAllNotifications,
} = require("../controllers/notificationController");

// ======================================
// Notification Routes
// ======================================

// Get notifications
router.get("/", protect, getNotifications);

// Create notification
router.post("/", protect, createNotification);

// IMPORTANT:
// These routes MUST come BEFORE :id routes

// Mark all as read
router.put("/read-all", protect, markAllRead);

// Delete all notifications
router.delete("/", protect, deleteAllNotifications);

// Mark one as read
router.put("/:id/read", protect, markAsRead);

// Delete one notification
router.delete("/:id", protect, deleteNotification);

module.exports = router;