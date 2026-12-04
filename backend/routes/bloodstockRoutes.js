const express = require("express");
const router = express.Router();

const {
    addBloodStock,
    getBloodStock,
    updatedBloodStock,
    deleteBloodStock,
    filterBloodStock
} = require("../controllers/bloodstockController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, adminMiddleware, addBloodStock);

router.put("/:id", authMiddleware, adminMiddleware, updatedBloodStock);

router.delete("/:id", authMiddleware, adminMiddleware, deleteBloodStock);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("patient", "donor", "admin"),
    getBloodStock
);

router.get(
    "/filter",
    authMiddleware,
    roleMiddleware("patient", "donor", "admin"),
    filterBloodStock
);

module.exports = router;