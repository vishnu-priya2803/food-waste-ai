const express = require("express");

const router = express.Router();

// ==========================================
// Controllers
// ==========================================

const {
  getSystemReport,
  foodReport,
  ngoReport,
  volunteerReport,
  userReport,
} = require("../Controllers/reportController");

// ==========================================
// Middleware
// ==========================================

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Admin Report Routes
// ==========================================

// Complete System Report
router.get(
  "/",
  authMiddleware,
  roleMiddleware("Admin"),
  getSystemReport
);

// Food Report
router.get(
  "/foods",
  authMiddleware,
  roleMiddleware("Admin"),
  foodReport
);

// NGO Report
router.get(
  "/ngos",
  authMiddleware,
  roleMiddleware("Admin"),
  ngoReport
);

// Volunteer Report
router.get(
  "/volunteers",
  authMiddleware,
  roleMiddleware("Admin"),
  volunteerReport
);

// User Report
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("Admin"),
  userReport
);

module.exports = router;