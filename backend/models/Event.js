const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    type: {
      type: String,
      enum: ["workshop", "competition", "seminar", "social", "other"],
      default: "other",
    },
    club: { type: mongoose.Schema.Types.ObjectId, ref: "Club" },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    posterUrl: { type: String, default: "" },
    venue: { type: String, default: "" },
    startAt: { type: Date, required: true },
    endAt: { type: Date },
    capacity: { type: Number, default: 0 },
    registrations: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    tags: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
