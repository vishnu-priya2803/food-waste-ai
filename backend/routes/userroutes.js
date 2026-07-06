const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../Controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Get All Users
router.get("/all", authMiddleware, getUsers);

// Get User By ID
router.get("/:id", authMiddleware, getUserById);

// Update User
router.put("/update/:id", authMiddleware, updateUser);

// Delete User
router.delete("/delete/:id", authMiddleware, deleteUser);

module.exports = router;