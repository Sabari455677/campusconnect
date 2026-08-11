const router = require("express").Router();
const { getOverview } = require("../controllers/analyticsController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

router.get("/overview", verifyToken, requireRole("faculty", "admin", "club_admin"), getOverview);

module.exports = router;
