const express = require("express");
const router = express.Router();

const {
    createNotification,
    getAllNotifications,
    updateNotification,
    deleteNotification
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/", authMiddleware, adminMiddleware, createNotification);

router.get("/", authMiddleware, adminMiddleware, getAllNotifications);

router.put("/:id", authMiddleware, adminMiddleware, updateNotification);

router.delete("/:id", authMiddleware, adminMiddleware, deleteNotification);

module.exports = router;