const Food = require("../models/Food");
const NGO = require("../models/ngo");
const Volunteer = require("../models/volunteer");
const User = require("../models/User");

// ==========================================
// Overall Report
// ==========================================

const getSystemReport = async (req, res) => {
  try {

    // Food Counts
    const totalFoods = await Food.countDocuments();

    const availableFoods = await Food.countDocuments({
      status: "Available",
    });

    const acceptedFoods = await Food.countDocuments({
      status: "Accepted",
    });

    const deliveredFoods = await Food.countDocuments({
      status: "Delivered",
    });

    // NGO Counts
    const totalNGOs = await NGO.countDocuments();

    const activeNGOs = await NGO.countDocuments({
      status: "Active",
    });

    const inactiveNGOs = await NGO.countDocuments({
      status: "Inactive",
    });

    // Volunteer Counts
    const totalVolunteers = await Volunteer.countDocuments();

    const availableVolunteers = await Volunteer.countDocuments({
      status: "Available",
    });

    const busyVolunteers = await Volunteer.countDocuments({
      status: "Busy",
    });

    // User Count
    const totalUsers = await User.countDocuments();

    // Recent Data
    const recentFoods = await Food.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const recentNGOs = await NGO.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const recentVolunteers = await Volunteer.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const recentUsers = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({

      success: true,

      report: {

        foodReport: {

          totalFoods,

          availableFoods,

          acceptedFoods,

          deliveredFoods

        },

        ngoReport: {

          totalNGOs,

          activeNGOs,

          inactiveNGOs

        },

        volunteerReport: {

          totalVolunteers,

          availableVolunteers,

          busyVolunteers

        },

        userReport: {

          totalUsers

        }

      },

      recentActivities: {

        recentFoods,

        recentNGOs,

        recentVolunteers,

        recentUsers

      }

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }
};

// ==========================================
// Food Report
// ==========================================

const foodReport = async (req, res) => {

  try {

    const foods = await Food.find();

    res.status(200).json({

      success: true,

      total: foods.length,

      foods

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};

// ==========================================
// NGO Report
// ==========================================

const ngoReport = async (req, res) => {

  try {

    const ngos = await NGO.find();

    res.status(200).json({

      success: true,

      total: ngos.length,

      ngos

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};

// ==========================================
// Volunteer Report
// ==========================================

const volunteerReport = async (req, res) => {

  try {

    const volunteers = await Volunteer.find();

    res.status(200).json({

      success: true,

      total: volunteers.length,

      volunteers

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};

// ==========================================
// User Report
// ==========================================

const userReport = async (req, res) => {

  try {

    const users = await User.find().select("-password");

    res.status(200).json({

      success: true,

      total: users.length,

      users

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

};

module.exports = {

  getSystemReport,

  foodReport,

  ngoReport,

  volunteerReport,

  userReport

};