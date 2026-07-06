const NGO = require("../models/ngo");
const Food = require("../models/Food");

// =======================================
// Register NGO
// =======================================
const addNGO = async (req, res) => {
  try {
    const ngo = await NGO.create(req.body);

    res.status(201).json({
      success: true,
      message: "NGO Registered Successfully",
      ngo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Get All NGOs
// =======================================
const getNGOs = async (req, res) => {
  try {
    const ngos = await NGO.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalNGOs: ngos.length,
      ngos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Get NGO By ID
// =======================================
const getNGOById = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    res.status(200).json({
      success: true,
      ngo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Update NGO
// =======================================
const updateNGO = async (req, res) => {
  try {
    const ngo = await NGO.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "NGO Updated Successfully",
      ngo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Delete NGO
// =======================================
const deleteNGO = async (req, res) => {
  try {
    const ngo = await NGO.findByIdAndDelete(req.params.id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "NGO Deleted Successfully",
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
    const { ngoName } = req.body;

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food donation not found",
      });
    }

    food.status = "Accepted";
    food.aiNGO = ngoName;

    await food.save();

    res.status(200).json({
      success: true,
      message: "Food Accepted Successfully",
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
// NGO Dashboard Statistics
// =======================================
const ngoDashboard = async (req, res) => {
  try {
    const totalNGOs = await NGO.countDocuments();

    const activeNGOs = await NGO.countDocuments({
      status: "Active",
    });

    const inactiveNGOs = await NGO.countDocuments({
      status: "Inactive",
    });

    const acceptedFoods = await Food.countDocuments({
      status: "Accepted",
    });

    const deliveredFoods = await Food.countDocuments({
      status: "Delivered",
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalNGOs,
        activeNGOs,
        inactiveNGOs,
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
  addNGO,
  getNGOs,
  getNGOById,
  updateNGO,
  deleteNGO,
  acceptFood,
  ngoDashboard,
};