const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createDonationSchedule,
    getDonorSchedules,
} = require("../controllers/donationScheduleController");

router.post("/", authMiddleware, createDonationSchedule);

router.get("/", authMiddleware, getDonorSchedules);

module.exports = router;
