const express = require("express");

const router = express.Router();

// Controllers
const {
  register,
  login,
  getProfile,
  updateProfile,
  getAllUsers,
  deleteUser,
} = require("../Controllers/authController");

// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==========================================
// Public Routes
// ==========================================

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// ==========================================
// Protected Routes
// ==========================================

// Logged-in User Profile
router.get(
  "/profile",
  authMiddleware,
  getProfile
);

// Update Profile
router.put(
  "/profile",
  authMiddleware,
  updateProfile
);

// ==========================================
// Admin Routes
// ==========================================

// Get All Users
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("Admin"),
  getAllUsers
);

// Delete User
router.delete(
  "/users/:id",
  authMiddleware,
  roleMiddleware("Admin"),
  deleteUser
);

module.exports = router;