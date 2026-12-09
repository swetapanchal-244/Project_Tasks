const BloodStock = require("../models/BloodStock");

const addBloodStock = async (req, res) => {
    try {
        const { bloodGroup, units } = req.body;

        if (!bloodGroup || units === undefined) {
            return res.status(400).json({
                message: "Blood group and units are required"
            });
        }

        const bloodStock = await BloodStock.create({
            bloodGroup,
            units
        });

        return res.status(201).json({
            message: "Blood stock added successfully",
            bloodStock
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add blood stock",
            error: error.message
        });
    }
};

const getBloodStock = async (req, res) => {
    try {
        const bloodStock = await BloodStock.find()
            .sort({ bloodGroup: 1 });

        return res.status(200).json({
            message: "Blood stock fetched successfully",
            bloodStock
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch blood stock",
            error: error.message
        });
    }
};

const filterBloodStock = async (req, res) => {
    try {
        const { bloodGroup } = req.query;

        if (!bloodGroup) {
            return res.status(400).json({
                message: "Blood group is required"
            });
        }

        const searchGroup = bloodGroup.trim().toUpperCase();

        const validBloodGroups = [
            "A", "A+", "A-", "B+", "B-",
            "AB+", "AB-", "O+", "O-"
        ];

        if (!validBloodGroups.includes(searchGroup)) {
            return res.status(400).json({
                message: "Invalid blood group"
            });
        }

        const bloodStock = await BloodStock.find({
            bloodGroup: searchGroup,
            units: { $gt: 0 }
        }).sort({ createdAt: -1 });

        const totalAvailableUnits = bloodStock.reduce(
            (total, stock) => total + stock.units,
            0
        );

        return res.status(200).json({
            message: totalAvailableUnits > 0
                ? "Blood availability fetched successfully"
                : "No blood available for this group",

            bloodGroup: searchGroup,
            isAvailable: totalAvailableUnits > 0,
            totalAvailableUnits,
            bloodStock
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to search blood availability",
            error: error.message
        });
    }
};

const updatedBloodStock = async (req, res) => {
    try {
        const { bloodGroup, units } = req.body;

        const updatedStock = await BloodStock.findByIdAndUpdate(
            req.params.id,
            { bloodGroup, units },
            { new: true, runValidators: true }
        );

        if (!updatedStock) {
            return res.status(404).json({
                message: "Blood stock not found"
            });
        }

        return res.status(200).json({
            message: "Blood stock updated successfully",
            bloodStock: updatedStock
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update blood stock",
            error: error.message
        });
    }
};

const deleteBloodStock = async (req, res) => {
    try {
        const deleteStock = await BloodStock.findByIdAndDelete(
            req.params.id
        );

        if (!deleteStock) {
            return res.status(404).json({
                message: "Blood stock not found"
            });
        }

        return res.status(200).json({
            message: "Blood stock deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete blood stock",
            error: error.message
        });
    }
};

module.exports = {
    addBloodStock,
    getBloodStock,
    filterBloodStock,
    updatedBloodStock,
    deleteBloodStock
};
