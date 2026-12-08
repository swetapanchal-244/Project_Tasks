require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const patientRoutes = require("./routes/patientRoutes");
const donorRoutes = require("./routes/donorRoutes");
const bloodStockRoutes = require("./routes/bloodstockRoutes");
const patientRequestRoutes = require("./routes/patientRequestRoutes");
const donationScheduleRoutes = require("./routes/donationScheduleRoutes");
const forgotPasswordRoutes = require("./routes/forgotPasswordRoutes");
const profileRoutes = require("./routes/profileRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const adminStatsRoutes = require("./routes/adminStatsRoutes");

const cors = require("cors");

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/donors", donorRoutes);
app.use("/api/blood-stock", bloodStockRoutes);
app.use("/api/patient-requests", patientRequestRoutes);
app.use("/api/donation-schedules", donationScheduleRoutes);
app.use("/api/auth", forgotPasswordRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/admin/stats", adminStatsRoutes);

app.get("/", (req, res) => {
    res.send("BloodLink Backend Server is Ruuning!");
});

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on http:localhost:${PORT}`);
    });
};

startServer();