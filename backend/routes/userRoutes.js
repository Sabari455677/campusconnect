const router = require("express").Router();
const { getUser, updateProfile, listUsers, setRole } = require("../controllers/userController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

router.get("/", verifyToken, listUsers);
router.get("/:id", verifyToken, getUser);
router.put("/me/profile", verifyToken, updateProfile);
router.put("/:id/role", verifyToken, requireRole("admin"), setRole);

module.exports = router;
