const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    createDonationSchedule,
    getDonorSchedules,
    getDonorHistory,
    getAllDonationSchedules
} = require("../controllers/donationScheduleController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware("donor"),
    createDonationSchedule
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("donor"),
    getDonorSchedules
);

router.get(
    "/history",
    authMiddleware,
    roleMiddleware("donor"),
    getDonorHistory
);

router.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    getAllDonationSchedules
);

module.exports = router;