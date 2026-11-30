const express = require("express");
const router = express.Router();

const {
    createPatientRequest,
    getPatientRequests
} = require("../controllers/patientRequestController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createPatientRequest);

router.get("/", authMiddleware, getPatientRequests);

module.exports = router;