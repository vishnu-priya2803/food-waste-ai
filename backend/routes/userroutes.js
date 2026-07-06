const express = require("express");

const router = express.Router();

// ==========================================
// Controllers
// ==========================================

const {
  addUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  userDashboard,
  userStatistics,
} = require("../Controllers/userController");

// ==========================================
// Middleware
// ==========================================

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Public Routes
// ==========================================

// Register User
router.post("/", addUser);

// ==========================================
// Protected Routes
// ==========================================

// User Dashboard
router.get(
  "/dashboard",
  authMiddleware,
  userDashboard
);

// User Statistics (Admin Only)
router.get(
  "/statistics",
  authMiddleware,
  roleMiddleware("Admin"),
  userStatistics
);

// Get All Users (Admin Only)
router.get(
  "/",
  authMiddleware,
  roleMiddleware("Admin"),
  getUsers
);

// Get User By ID
router.get(
  "/:id",
  authMiddleware,
  getUserById
);

// Update User
router.put(
  "/:id",
  authMiddleware,
  updateUser
);

// Delete User (Admin Only)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("Admin"),
  deleteUser
);

module.exports = router;