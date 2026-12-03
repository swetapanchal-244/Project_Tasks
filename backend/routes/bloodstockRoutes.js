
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

router.post("/", authMiddleware, adminMiddleware, addBloodStock);

router.get("/", authMiddleware, getBloodStock);

router.get("/filter", authMiddleware, filterBloodStock);

router.put("/:id", authMiddleware, adminMiddleware, updatedBloodStock);
router.delete("/:id", authMiddleware, adminMiddleware, deleteBloodStock);

module.exports = router;
