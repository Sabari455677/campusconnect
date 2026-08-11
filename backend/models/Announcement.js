const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    category: {
      type: String,
      enum: ["academic", "deadline", "campus", "event", "general"],
      default: "general",
    },
    priority: { type: String, enum: ["low", "normal", "high"], default: "normal" },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    attachmentUrl: { type: String, default: "" },
    audience: {
      type: String,
      enum: ["all", "students", "faculty", "club_admins"],
      default: "all",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", announcementSchema);
