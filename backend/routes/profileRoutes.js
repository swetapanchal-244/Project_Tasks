const express = require("express");
const router = express.Router();

const { updateUserProfile } = require("../controllers/profileController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.put(
    "/update",
    authMiddleware,
    roleMiddleware("patient", "donor", "admin"),
    updateUserProfile
);

module.exports = router;