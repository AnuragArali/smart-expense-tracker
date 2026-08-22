const Notification = require("../models/Notification");

const createNotification = async ({
  user,
  title,
  message,
  type,
}) => {
  try {
    await Notification.create({
      user,
      title,
      message,
      type,
      isRead: false,
    });
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = createNotification;