const express = require("express");
const router = express.Router();

const { getAdminStatistics } = require("../controllers/adminStatsController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/", authMiddleware, adminMiddleware, getAdminStatistics);

module.exports = router;
