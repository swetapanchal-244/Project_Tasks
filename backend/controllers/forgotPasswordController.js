const OTP = require("../models/OTP");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const sendOTPEmail = require("../utils/emailService");

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        await OTP.deleteMany({ email });

        await OTP.create({
            email,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        });

        await sendOTPEmail(email, otp);

        return res.status(200).json({
            message: "OTP sent successfully to your email",
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to send OTP",
            error: error.message,
        });
    }
};

// Verify OTP and reset password
const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword, confirmPassword } = req.body;

        if (!email || !otp || !newPassword || !confirmPassword) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match",
            });
        }

        const otpRecord = await OTP.findOne({ email, otp });

        if (!otpRecord || otpRecord.expiresAt < new Date()) {
            return res.status(400).json({
                message: "Invalid or expired OTP",
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const user = await User.findOneAndUpdate(
            { email },
            { password: hashedPassword }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        await OTP.deleteMany({ email });

        return res.status(200).json({
            message: "Password reset successfully",
        });

    } catch (error) {
        return res.status(500).json({
            message: "Password reset failed",
            error: error.message,
        });
    }
};

module.exports = {
    forgotPassword,
    resetPassword,
};
