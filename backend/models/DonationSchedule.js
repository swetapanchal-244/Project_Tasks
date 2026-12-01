
const mongoose = require("mongoose");

const donationScheduleSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donor",
            required: true,
        },

        donationDate: {
            type: Date,
            required: true,
        },

        donationTime: {
            type: String,
            required: true,
        },

        location: {
            type: String,
            required: true,
            trim: true,
        },

        status: {
            type: String,
            enum: ["scheduled", "completed", "cancelled"],
            default: "scheduled",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "DonationSchedule",
    donationScheduleSchema
);
