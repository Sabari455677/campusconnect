const Club = require("../models/Club");
const User = require("../models/User");
const { notifyUsers } = require("../utils/notify");

const listClubs = async (req, res) => {
  const { q, category } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) filter.name = { $regex: q, $options: "i" };
  const clubs = await Club.find(filter)
    .select("name category description logoUrl coverUrl members admins")
    .sort({ createdAt: -1 });
  res.json(clubs);
};

const getClub = async (req, res) => {
  const club = await Club.findById(req.params.id)
    .populate("admins", "name avatarUrl")
    .populate("members", "name avatarUrl department");
  if (!club) return res.status(404).json({ message: "Club not found" });
  res.json(club);
};

const createClub = async (req, res) => {
  const { name, category, description, logoUrl, coverUrl } = req.body;
  if (!name) return res.status(400).json({ message: "Club name is required" });

  const existing = await Club.findOne({ name });
  if (existing) return res.status(400).json({ message: "A club with this name already exists" });

  const club = await Club.create({
    name,
    category,
    description,
    logoUrl,
    coverUrl,
    admins: [req.user._id],
    members: [req.user._id],
    createdBy: req.user._id,
  });

  await User.findByIdAndUpdate(req.user._id, { $addToSet: { clubs: club._id } });
  res.status(201).json(club);
};

const updateClub = async (req, res) => {
  const club = await Club.findById(req.params.id);
  if (!club) return res.status(404).json({ message: "Club not found" });

  const isClubAdmin = club.admins.some((id) => id.equals(req.user._id));
  if (!isClubAdmin && req.user.role !== "admin") {
    return res.status(403).json({ message: "Only club admins can edit this club" });
  }

  const allowed = ["category", "description", "logoUrl", "coverUrl"];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) club[field] = req.body[field];
  });
  await club.save();
  res.json(club);
};

const joinClub = async (req, res) => {
  const club = await Club.findById(req.params.id);
  if (!club) return res.status(404).json({ message: "Club not found" });

  await Club.findByIdAndUpdate(club._id, { $addToSet: { members: req.user._id } });
  await User.findByIdAndUpdate(req.user._id, { $addToSet: { clubs: club._id } });
  res.json({ message: "Joined club" });
};

const leaveClub = async (req, res) => {
  const club = await Club.findById(req.params.id);
  if (!club) return res.status(404).json({ message: "Club not found" });

  await Club.findByIdAndUpdate(club._id, { $pull: { members: req.user._id } });
  await User.findByIdAndUpdate(req.user._id, { $pull: { clubs: club._id } });
  res.json({ message: "Left club" });
};

const postClubAnnouncement = async (req, res) => {
  const club = await Club.findById(req.params.id);
  if (!club) return res.status(404).json({ message: "Club not found" });

  const isClubAdmin = club.admins.some((id) => id.equals(req.user._id));
  if (!isClubAdmin && req.user.role !== "admin") {
    return res.status(403).json({ message: "Only club admins can post here" });
  }

  const { title, message } = req.body;
  club.announcements.unshift({ title, message });
  await club.save();

  await notifyUsers(req.app, club.members, {
    type: "club",
    title: `${club.name}: ${title}`,
    message,
    link: `/clubs/${club._id}`,
  });

  res.status(201).json(club.announcements[0]);
};

module.exports = {
  listClubs,
  getClub,
  createClub,
  updateClub,
  joinClub,
  leaveClub,
  postClubAnnouncement,
};
