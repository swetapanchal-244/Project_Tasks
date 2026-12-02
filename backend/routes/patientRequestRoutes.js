const express = require("express");
const router = express.Router();

const {
    createPatientRequest,
    getPatientRequests,
    getAllPatientRequests
} = require("../controllers/patientRequestController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/", authMiddleware, createPatientRequest);

router.get("/", authMiddleware, getPatientRequests);

router.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    getAllPatientRequests
);

module.exports = router;