const Announcement = require("../models/Announcement");
const User = require("../models/User");
const { notifyUsers } = require("../utils/notify");

const listAnnouncements = async (req, res) => {
  const { category } = req.query;
  const filter = {};
  if (category) filter.category = category;
  const items = await Announcement.find(filter)
    .populate("postedBy", "name role")
    .sort({ priority: -1, createdAt: -1 });
  res.json(items);
};

const createAnnouncement = async (req, res) => {
  const { title, message, category, priority, attachmentUrl, audience } = req.body;
  if (!title || !message) {
    return res.status(400).json({ message: "Title and message are required" });
  }

  const announcement = await Announcement.create({
    title,
    message,
    category,
    priority,
    attachmentUrl,
    audience,
    postedBy: req.user._id,
  });

  const filter = {};
  if (audience && audience !== "all") {
    if (audience === "students") filter.role = "student";
    if (audience === "faculty") filter.role = "faculty";
    if (audience === "club_admins") filter.role = "club_admin";
  }
  const recipients = await User.find(filter).select("_id");
  await notifyUsers(
    req.app,
    recipients.map((u) => u._id),
    { type: "announcement", title, message, link: "/announcements" }
  );

  res.status(201).json(announcement);
};

const deleteAnnouncement = async (req, res) => {
  const item = await Announcement.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Announcement not found" });

  const isOwner = item.postedBy?.equals(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed to delete this announcement" });
  }
  await item.deleteOne();
  res.json({ message: "Announcement deleted" });
};

module.exports = { listAnnouncements, createAnnouncement, deleteAnnouncement };
