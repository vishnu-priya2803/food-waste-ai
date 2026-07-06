const express = require("express");

const router = express.Router();

// ==========================================
// Controllers
// ==========================================

const {
  addNGO,
  getNGOs,
  getNGOById,
  updateNGO,
  deleteNGO,
  acceptFood,
  ngoDashboard,
} = require("../Controllers/ngoController");

// ==========================================
// Middleware
// ==========================================

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Public Routes
// ==========================================

// Get All NGOs
router.get("/", getNGOs);

// NGO Dashboard
router.get("/dashboard", ngoDashboard);

// Get NGO By ID
router.get("/:id", getNGOById);

// ==========================================
// Admin Routes
// ==========================================

// Register NGO
router.post(
  "/",
  authMiddleware,
  roleMiddleware("Admin"),
  addNGO
);

// Update NGO
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("Admin"),
  updateNGO
);

// Delete NGO
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("Admin"),
  deleteNGO
);

// ==========================================
// NGO Routes
// ==========================================

// Accept Food Donation
router.put(
  "/accept/:id",
  authMiddleware,
  roleMiddleware("NGO", "Admin"),
  acceptFood
);

module.exports = router;