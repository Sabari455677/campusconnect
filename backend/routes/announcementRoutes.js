const router = require("express").Router();
const {
  listAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
} = require("../controllers/announcementController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

router.get("/", listAnnouncements);
router.post("/", verifyToken, requireRole("faculty", "admin"), createAnnouncement);
router.delete("/:id", verifyToken, deleteAnnouncement);

module.exports = router;
