const router = require("express").Router();
const {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  registerForEvent,
  unregisterFromEvent,
} = require("../controllers/eventController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

router.get("/", listEvents);
router.get("/:id", getEvent);
router.post("/", verifyToken, requireRole("club_admin", "faculty", "admin"), createEvent);
router.put("/:id", verifyToken, updateEvent);
router.post("/:id/register", verifyToken, registerForEvent);
router.post("/:id/unregister", verifyToken, unregisterFromEvent);

module.exports = router;
