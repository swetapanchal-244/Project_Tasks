const Notification = require("../models/Notification");

const createNotification = async (req, res) => {
    try {
        const { title, message, type } = req.body;

        if (!title || !message) {
            return res.status(400).json({
                message: "Title and message are required"
            });
        }

        const notification = await Notification.create({
            title,
            message,
            type,
            createdBy: req.user.id
        });

        return res.status(201).json({
            message: "Notification created successfully",
            notification
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create notification",
            error: error.message
        });
    }
};

const getAllNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Notifications fetched successfully",
            totalRecords: notifications.length,
            notifications
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch notifications",
            error: error.message
        });
    }
};

const updateNotification = async (req, res) => {
    try {
        const { title, message, type } = req.body;

        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            { title, message, type },
            { new: true, runValidators: true }
        );

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        return res.status(200).json({
            message: "Notification updated successfully",
            notification
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update notification",
            error: error.message
        });
    }
};

const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndDelete(
            req.params.id
        );

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        return res.status(200).json({
            message: "Notification deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete notification",
            error: error.message
        });
    }
};

module.exports = {
    createNotification,
    getAllNotifications,
    updateNotification,
    deleteNotification
};