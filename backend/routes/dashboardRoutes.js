const express = require("express");

const router = express.Router();

// Controller
const {
  getDashboard,
} = require("../Controllers/dashboardController");

// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Dashboard Routes
// ==========================================

// Admin Dashboard
router.get("/", getDashboard);
module.exports = router;