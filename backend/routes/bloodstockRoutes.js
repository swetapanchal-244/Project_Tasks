const express = require("express");
const router = express.Router();

const {
    addBloodStock,
    getBloodStock,
    updatedBloodStock,
    deleteBloodStock
} = require("../controllers/bloodstockController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/", authMiddleware, adminMiddleware, addBloodStock);

router.get("/", authMiddleware, adminMiddleware, getBloodStock);

router.put("/:id", authMiddleware, adminMiddleware, updatedBloodStock);

router.delete("/:id", authMiddleware, adminMiddleware, deleteBloodStock);

module.exports = router;