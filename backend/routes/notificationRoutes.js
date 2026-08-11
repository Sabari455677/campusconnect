const router = require("express").Router();
const { listNotifications, markRead, markAllRead } = require("../controllers/notificationController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", verifyToken, listNotifications);
router.put("/:id/read", verifyToken, markRead);
router.put("/read-all", verifyToken, markAllRead);

module.exports = router;
