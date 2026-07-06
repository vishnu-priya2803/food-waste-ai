const User = require("../models/User");
const Food = require("../models/Food");

// ==========================================
// Register User
// ==========================================

const addUser = async (req, res) => {
  try {

    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get All Users
// ==========================================

const getUsers = async (req, res) => {
  try {

    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalUsers: users.length,
      users,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get User By ID
// ==========================================

const getUserById = async (req, res) => {
  try {

    const user = await User.findById(req.params.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Update User
// ==========================================

const updateUser = async (req, res) => {
  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User Updated Successfully",
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Delete User
// ==========================================

const deleteUser = async (req, res) => {
  try {

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// User Dashboard
// ==========================================

const userDashboard = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();

    const totalFoodDonations = await Food.countDocuments();

    const availableFoods = await Food.countDocuments({
      status: "Available",
    });

    const acceptedFoods = await Food.countDocuments({
      status: "Accepted",
    });

    const deliveredFoods = await Food.countDocuments({
      status: "Delivered",
    });

    const recentUsers = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({

      success: true,

      dashboard: {

        totalUsers,

        totalFoodDonations,

        availableFoods,

        acceptedFoods,

        deliveredFoods,

      },

      recentUsers,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }
};

// ==========================================
// User Statistics
// ==========================================

const userStatistics = async (req, res) => {
  try {

    const adminCount = await User.countDocuments({
      role: "Admin",
    });

    const donorCount = await User.countDocuments({
      role: "Donor",
    });

    const ngoCount = await User.countDocuments({
      role: "NGO",
    });

    const volunteerCount = await User.countDocuments({
      role: "Volunteer",
    });

    res.status(200).json({

      success: true,

      statistics: {

        adminCount,

        donorCount,

        ngoCount,

        volunteerCount,

      },

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }
};

module.exports = {

  addUser,

  getUsers,

  getUserById,

  updateUser,

  deleteUser,

  userDashboard,

  userStatistics,

};