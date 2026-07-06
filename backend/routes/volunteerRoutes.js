const express = require("express");

const router = express.Router();

// ==========================================
// Controllers
// ==========================================

const {
  addVolunteer,
  getVolunteers,
  getVolunteerById,
  updateVolunteer,
  deleteVolunteer,
  assignFood,
  completeDelivery,
  volunteerDashboard,
  volunteerStatistics,
} = require("../Controllers/volunteerController");

// ==========================================
// Middleware
// ==========================================

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Public Routes
// ==========================================

// Get All Volunteers
router.get("/", getVolunteers);

// Volunteer Dashboard
router.get(
  "/dashboard",
  authMiddleware,
  volunteerDashboard
);

// Volunteer Statistics
router.get(
  "/statistics",
  authMiddleware,
  roleMiddleware("Admin"),
  volunteerStatistics
);

// Get Volunteer By ID
router.get(
  "/:id",
  authMiddleware,
  getVolunteerById
);

// ==========================================
// Admin Routes
// ==========================================

// Register Volunteer
router.post(
  "/",
  authMiddleware,
  roleMiddleware("Admin"),
  addVolunteer
);

// Update Volunteer
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("Admin", "Volunteer"),
  updateVolunteer
);

// Delete Volunteer
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("Admin"),
  deleteVolunteer
);

// ==========================================
// Volunteer Delivery Routes
// ==========================================

// Assign Volunteer to Food
router.put(
  "/assign/:id",
  authMiddleware,
  roleMiddleware("Admin", "NGO"),
  assignFood
);

// Complete Delivery
router.put(
  "/deliver/:id",
  authMiddleware,
  roleMiddleware("Volunteer", "Admin"),
  completeDelivery
);

module.exports = router;