const mongoose = require("mongoose");

const bloodStockSchema = new mongoose.Schema(
    {
        bloodGroup: {
            type: String,
            required: true,
            enum: ["A", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
        },

        units: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("BloodStock", bloodStockSchema);