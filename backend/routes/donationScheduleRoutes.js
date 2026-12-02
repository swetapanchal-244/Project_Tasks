const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    createDonationSchedule,
    getDonorSchedules,
    getAllDonationSchedules
} = require("../controllers/donationScheduleController");

router.post("/", authMiddleware, createDonationSchedule);

router.get("/", authMiddleware, getDonorSchedules);

router.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    getAllDonationSchedules
);

module.exports = router;
