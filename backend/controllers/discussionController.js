const Discussion = require("../models/Discussion");

const listDiscussions = async (req, res) => {
  const { tag, q } = req.query;
  const filter = {};
  if (tag) filter.tag = tag;
  if (q) filter.title = { $regex: q, $options: "i" };
  const items = await Discussion.find(filter)
    .populate("author", "name avatarUrl")
    .sort({ createdAt: -1 });
  res.json(items);
};

const getDiscussion = async (req, res) => {
  const item = await Discussion.findById(req.params.id)
    .populate("author", "name avatarUrl")
    .populate("replies.author", "name avatarUrl");
  if (!item) return res.status(404).json({ message: "Discussion not found" });
  res.json(item);
};

const createDiscussion = async (req, res) => {
  const { title, body, tag } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const item = await Discussion.create({ title, body, tag, author: req.user._id });
  res.status(201).json(item);
};

const addReply = async (req, res) => {
  const item = await Discussion.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Discussion not found" });

  const { content } = req.body;
  if (!content) return res.status(400).json({ message: "Reply content is required" });

  item.replies.push({ author: req.user._id, content });
  await item.save();
  res.status(201).json(item.replies[item.replies.length - 1]);
};

const toggleUpvote = async (req, res) => {
  const item = await Discussion.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Discussion not found" });

  const already = item.upvotes.some((id) => id.equals(req.user._id));
  if (already) {
    item.upvotes = item.upvotes.filter((id) => !id.equals(req.user._id));
  } else {
    item.upvotes.push(req.user._id);
  }
  await item.save();
  res.json({ upvotes: item.upvotes.length, upvoted: !already });
};

module.exports = { listDiscussions, getDiscussion, createDiscussion, addReply, toggleUpvote };
