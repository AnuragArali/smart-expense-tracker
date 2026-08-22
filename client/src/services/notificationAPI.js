import API from "./api";

// Get all notifications
export const getNotifications = () =>
  API.get("/notifications");

// Create notification
export const createNotification = (data) =>
  API.post("/notifications", data);

// Mark as read
export const markAsRead = (id) =>
  API.put(`/notifications/${id}/read`);

// Delete notification
export const deleteNotification = (id) =>
  API.delete(`/notifications/${id}`);

export const markAllRead = () =>
  API.put("/notifications/read-all");

export const deleteAllNotifications = () =>
  API.delete("/notifications");