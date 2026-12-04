const PatientRequest = require("../models/PatientRequest");
const Patient = require("../models/Patient");

const createPatientRequest = async (req, res) => {
    try {
        const { bloodGroup, units, hospitalName, contactNumber } = req.body;

        if (!bloodGroup || !units || !hospitalName || !contactNumber) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const patient = await Patient.findById(req.user.id);

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        const patientRequest = await PatientRequest.create({
            patient: patient._id,
            patientName: patient.fullName,
            bloodGroup,
            units,
            hospitalName,
            contactNumber
        });

        return res.status(201).json({
            message: "Blood request created successfully",
            patientRequest
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create blood request",
            error: error.message
        });
    }
};

const getPatientRequests = async (req, res) => {
    try {
        const requests = await PatientRequest.find({
            patient: req.user.id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Blood requests fetched successfully",
            requests
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch blood requests",
            error: error.message
        });
    }
};

const getPatientHistory = async (req, res) => {
    try {
        const history = await PatientRequest.find({
            patient: req.user.id
        })
            .populate("patient", "fullName email phone")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Patient history fetched successfully",
            totalRecords: history.length,
            history
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch patient history",
            error: error.message
        });
    }
};

const getAllPatientRequests = async (req, res) => {
    try {
        const requests = await PatientRequest.find()
            .populate("patient", "fullName email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "All patient requests fetched successfully",
            requests
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch patient requests",
            error: error.message
        });
    }
};


module.exports = {
    createPatientRequest,
    getPatientRequests,
    getPatientHistory,
    getAllPatientRequests
};