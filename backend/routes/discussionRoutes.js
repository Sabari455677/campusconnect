const router = require("express").Router();
const {
  listDiscussions,
  getDiscussion,
  createDiscussion,
  addReply,
  toggleUpvote,
} = require("../controllers/discussionController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", listDiscussions);
router.get("/:id", getDiscussion);
router.post("/", verifyToken, createDiscussion);
router.post("/:id/replies", verifyToken, addReply);
router.post("/:id/upvote", verifyToken, toggleUpvote);

module.exports = router;
