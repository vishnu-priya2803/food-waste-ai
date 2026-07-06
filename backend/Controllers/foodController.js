const Food = require("../models/Food");

// =======================================
// Get All Foods
// =======================================
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Food donations fetched successfully",
      totalFoods: foods.length,
      foods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Get Food By ID
// =======================================
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food donation not found",
      });
    }

    res.status(200).json({
      success: true,
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Add Food Donation
// =======================================
const addFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);

    res.status(201).json({
      success: true,
      message: "Food donated successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Update Food
// =======================================
const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food donation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Food updated successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Delete Food
// =======================================
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food donation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Food deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// NGO Accept Food
// =======================================
const acceptFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    food.status = "Accepted";
    food.aiNGO = req.body.ngoName;

    await food.save();

    res.status(200).json({
      success: true,
      message: "Food accepted successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Assign Volunteer
// =======================================
const assignVolunteer = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    food.volunteer = req.body.volunteer;
    food.pickupTime = req.body.pickupTime;

    await food.save();

    res.status(200).json({
      success: true,
      message: "Volunteer assigned successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Mark Food as Delivered
// =======================================
const deliverFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }

    food.status = "Delivered";

    await food.save();

    res.status(200).json({
      success: true,
      message: "Food delivered successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Dashboard Statistics
// =======================================
const foodStatistics = async (req, res) => {
  try {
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

    res.status(200).json({
      success: true,
      statistics: {
        totalFoods,
        availableFoods,
        acceptedFoods,
        deliveredFoods,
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
  getFoods,
  getFoodById,
  addFood,
  updateFood,
  deleteFood,
  acceptFood,
  assignVolunteer,
  deliverFood,
  foodStatistics,
};