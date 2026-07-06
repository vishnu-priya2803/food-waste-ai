const User = require("../models/User");

// ==========================
// Register
// ==========================
const register = async (req, res) => {
  res.json({
    success: true,
    message: "Register API Working"
  });
};

// ==========================
// Login
// ==========================
const login = async (req, res) => {
  res.json({
    success: true,
    message: "Login API Working"
  });
};

// ==========================
// Get Profile
// ==========================
const getProfile = async (req, res) => {
  res.json({
    success: true,
    message: "Profile API Working"
  });
};

// ==========================
// Update Profile
// ==========================
const updateProfile = async (req, res) => {
  res.json({
    success: true,
    message: "Profile Updated"
  });
};

// ==========================
// Get All Users
// ==========================
const getAllUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

// ==========================
// Delete User
// ==========================
const deleteUser = async (req, res) => {
  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "User Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  getAllUsers,
  deleteUser
};