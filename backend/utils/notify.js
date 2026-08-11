const Notification = require("../models/Notification");

// Creates a notification for one or many users and emits it in real time
// if a Socket.io instance has been attached to the Express app.
const notifyUsers = async (app, userIds, { type, title, message, link }) => {
  const ids = Array.isArray(userIds) ? userIds : [userIds];
  if (!ids.length) return;

  const docs = await Notification.insertMany(
    ids.map((user) => ({ user, type, title, message, link }))
  );

  const io = app?.get?.("io");
  if (io) {
    docs.forEach((doc) => {
      io.to(String(doc.user)).emit("notification", doc);
    });
  }
  return docs;
};

module.exports = { notifyUsers };
