const express = require("express");
const router = express.Router();

const {
    createPatientRequest,
    getPatientRequests,
    getPatientHistory,
    getAllPatientRequests
} = require("../controllers/patientRequestController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
    "/",
    authMiddleware,
    roleMiddleware("patient"),
    createPatientRequest
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("patient"),
    getPatientRequests
);

router.get(
    "/history",
    authMiddleware,
    roleMiddleware("patient"),
    getPatientHistory
);

router.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    getAllPatientRequests
);

module.exports = router;