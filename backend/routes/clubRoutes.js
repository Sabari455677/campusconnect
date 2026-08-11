const router = require("express").Router();
const {
  listClubs,
  getClub,
  createClub,
  updateClub,
  joinClub,
  leaveClub,
  postClubAnnouncement,
} = require("../controllers/clubController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

router.get("/", listClubs);
router.get("/:id", getClub);
router.post("/", verifyToken, requireRole("club_admin", "faculty", "admin"), createClub);
router.put("/:id", verifyToken, updateClub);
router.post("/:id/join", verifyToken, joinClub);
router.post("/:id/leave", verifyToken, leaveClub);
router.post("/:id/announcements", verifyToken, postClubAnnouncement);

module.exports = router;
