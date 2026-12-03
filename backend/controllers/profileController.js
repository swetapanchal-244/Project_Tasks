const Patient = require("../models/Patient");
const Donor = require("../models/Donor");
const User = require("../models/User");

const updateUserProfile = async (req, res) => {
    try {
        const { fullName, name, email, phone, bloodGroup } = req.body;

        const userId = req.user.id;
        const role = req.user.role;

        let Model;
        let updateData = {};

        if (role === "patient") {
            Model = Patient;

            if (fullName !== undefined) updateData.fullName = fullName;
            if (email !== undefined) updateData.email = email;
            if (phone !== undefined) updateData.phone = phone;
            if (bloodGroup !== undefined) updateData.bloodGroup = bloodGroup;

        } else if (role === "donor") {
            Model = Donor;

            if (fullName !== undefined) updateData.fullName = fullName;
            if (email !== undefined) updateData.email = email;
            if (phone !== undefined) updateData.phone = phone;
            if (bloodGroup !== undefined) updateData.bloodGroup = bloodGroup;

        } else if (role === "admin") {
            Model = User;

            if (name !== undefined) updateData.name = name;
            if (email !== undefined) updateData.email = email;

        } else {
            return res.status(403).json({
                message: "Invalid user role"
            });
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "At least one field is required"
            });
        }

        const updatedUser = await Model.findByIdAndUpdate(
            userId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or phone number already exists"
            });
        }

        return res.status(500).json({
            message: "Failed to update profile",
            error: error.message
        });
    }
};

module.exports = { updateUserProfile };
