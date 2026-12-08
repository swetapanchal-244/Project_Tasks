const Patient = require("../models/Patient");
const Donor = require("../models/Donor");
const PatientRequest = require("../models/PatientRequest");
const DonationSchedule = require("../models/DonationSchedule");
const BloodStock = require("../models/BloodStock");
const Notification = require("../models/Notification");

const getAdminStatistics = async (req, res) => {
    try {
        const [
            totalPatients,
            totalDonors,
            totalBloodRequests,
            totalDonationSchedules,
            totalBloodStockRecords,
            totalNotifications
        ] = await Promise.all([
            Patient.countDocuments(),
            Donor.countDocuments(),
            PatientRequest.countDocuments(),
            DonationSchedule.countDocuments(),
            BloodStock.countDocuments(),
            Notification.countDocuments()
        ]);

        return res.status(200).json({
            message: "Admin statistics fetched successfully",
            statistics: {
                totalPatients,
                totalDonors,
                totalBloodRequests,
                totalDonationSchedules,
                totalBloodStockRecords,
                totalNotifications
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch admin statistics",
            error: error.message
        });
    }
};

module.exports = { getAdminStatistics };
