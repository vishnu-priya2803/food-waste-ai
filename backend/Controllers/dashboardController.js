const Food = require("../models/Food");
const NGO = require("../models/ngo");
const Volunteer = require("../models/volunteer");
const User = require("../models/User");

// ============================================
// Dashboard
// ============================================

const getDashboard = async (req, res) => {
  try {

    // ============================
    // Counts
    // ============================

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

    const totalNGOs = await NGO.countDocuments();

    const totalVolunteers = await Volunteer.countDocuments();

    const totalUsers = await User.countDocuments();

    // ============================
    // Recent Data
    // ============================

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

    // ============================
    // Response
    // ============================

    res.status(200).json({

      success: true,

     dashboard: {

  totalFood: totalFoods,

  availableFood: availableFoods,

  acceptedFood: acceptedFoods,

  deliveredFood: deliveredFoods,

  ngoCount: totalNGOs,

  volunteerCount: totalVolunteers,

  userCount: totalUsers

},

      recentFoods,

      recentNGOs,

      recentVolunteers,

      recentUsers

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }
};

module.exports = {
  getDashboard
};