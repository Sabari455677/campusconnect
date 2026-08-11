const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ["student", "club_admin", "faculty", "admin"],
      default: "student",
    },
    department: { type: String, default: "" },
    year: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    bio: { type: String, default: "", maxlength: 500 },
    skills: [{ type: String }],
    interests: [{ type: String }],
    achievements: [
      {
        title: String,
        description: String,
        date: Date,
      },
    ],
    clubs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Club" }],
    eventsRegistered: [{ type: mongoose.Schema.Types.ObjectId, ref: "Event" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
