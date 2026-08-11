const User = require("../models/User");
const { publicUser } = require("./authController");

const getUser = async (req, res) => {
  const user = await User.findById(req.params.id)
    .select("-password")
    .populate("clubs", "name logoUrl")
    .populate("eventsRegistered", "title startAt");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

const updateProfile = async (req, res) => {
  const allowed = ["name", "department", "year", "avatarUrl", "bio", "skills", "interests", "achievements"];
  const updates = {};
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  }).select("-password");

  res.json(user);
};

const listUsers = async (req, res) => {
  const { q, role, department } = req.query;
  const filter = {};
  if (role) filter.role = role;
  if (department) filter.department = department;
  if (q) filter.name = { $regex: q, $options: "i" };

  const users = await User.find(filter).select("-password").limit(100);
  res.json(users);
};

// Admin-only: change a user's role
const setRole = async (req, res) => {
  const { role } = req.body;
  if (!["student", "club_admin", "faculty", "admin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  ).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

module.exports = { getUser, updateProfile, listUsers, setRole };
