const express = require("express");

const router = express.Router();

// Controllers
const {
  getFoods,
  getFoodById,
  addFood,
  updateFood,
  deleteFood,
  acceptFood,
  assignVolunteer,
  deliverFood,
  foodStatistics,
} = require("../Controllers/foodController");

// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Public Routes
// ==========================================

// Get All Foods
router.get("/", getFoods);

// Food Statistics
router.get("/statistics", foodStatistics);

// Get Food By ID
router.get("/:id", getFoodById);

// ==========================================
// Donor Routes
// ==========================================

// Donate Food
router.post("/", addFood);
// Update Food
router.put("/:id", updateFood);

// Delete Food
router.delete("/:id", deleteFood);

// ==========================================
// NGO Routes
// ==========================================

// NGO Accept Food
router.put(
  "/accept/:id",
  authMiddleware,
  roleMiddleware("NGO", "Admin"),
  acceptFood
);

// ==========================================
// Volunteer Routes
// ==========================================

// Assign Volunteer
router.put(
  "/assign/:id",
  authMiddleware,
  roleMiddleware("Volunteer", "Admin"),
  assignVolunteer
);

// Mark Delivered
router.put(
  "/deliver/:id",
  authMiddleware,
  roleMiddleware("Volunteer", "Admin"),
  deliverFood
);

module.exports = router;