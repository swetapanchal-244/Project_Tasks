
const DonationSchedule = require("../models/DonationSchedule");
const Donor = require("../models/Donor");

const createDonationSchedule = async (req, res) => {
    try {
        const { donationDate, donationTime, location } = req.body;

        if (!donationDate || !donationTime || !location) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const donor = await Donor.findById(req.user.id);

        if (!donor) {
            return res.status(404).json({
                message: "Donor not found",
            });
        }

        const schedule = await DonationSchedule.create({
            donor: donor._id,
            donationDate,
            donationTime,
            location,
        });

        return res.status(201).json({
            message: "Donation scheduled successfully",
            schedule,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create donation schedule",
            error: error.message,
        });
    }
};

const getDonorSchedules = async (req, res) => {
    try {
        const schedules = await DonationSchedule.find({
            donor: req.user.id,
        }).sort({ donationDate: 1 });

        return res.status(200).json({
            message: "Donation schedules fetched successfully",
            schedules,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch donation schedules",
            error: error.message,
        });
    }
};

const getDonorHistory = async (req, res) => {
    try {
        const history = await DonationSchedule.find({
            donor: req.user.id,
        })
            .populate("donor", "fullName email phone bloodGroup")
            .sort({ donationDate: -1 });

        return res.status(200).json({
            message: "Donor history fetched successfully",
            totalRecords: history.length,
            history,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch donor history",
            error: error.message,
        });
    }
};


const getAllDonationSchedules = async (req, res) => {
    try {
        const schedules = await DonationSchedule.find()
            .populate("donor", "fullName email phone bloodGroup")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "All donation requests fetched successfully",
            schedules
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch donation requests",
            error: error.message
        });
    }
};


module.exports = {
    createDonationSchedule,
    getDonorSchedules,
    getDonorHistory,
    getAllDonationSchedules
};
