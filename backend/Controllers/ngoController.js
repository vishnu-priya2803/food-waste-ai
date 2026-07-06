const NGO = require("../models/NGO");

// Register NGO
const registerNGO = async (req, res) => {
  try {
    const { ngoName, address, phone, latitude, longitude } = req.body;

    const newNGO = new NGO({
      ngoName,
      address,
      phone,
      latitude,
      longitude,
    });

    await newNGO.save();

    res.status(201).json({
      success: true,
      message: "NGO Registered Successfully",
      data: newNGO,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error Registering NGO",
      error: error.message,
    });
  }
};

// Get All NGOs
const getNGOs = async (req, res) => {
  try {
    const ngos = await NGO.find();

    res.status(200).json({
      success: true,
      count: ngos.length,
      data: ngos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error Fetching NGOs",
      error: error.message,
    });
  }
};

// Get NGO by ID
const getNGOById = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO Not Found",
      });
    }

    res.status(200).json({
      success: true,
      data: ngo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error Fetching NGO",
      error: error.message,
    });
  }
};

// Update NGO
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
        message: "NGO Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "NGO Updated Successfully",
      data: ngo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error Updating NGO",
      error: error.message,
    });
  }
};

// Delete NGO
const deleteNGO = async (req, res) => {
  try {
    const ngo = await NGO.findByIdAndDelete(req.params.id);

    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "NGO Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error Deleting NGO",
      error: error.message,
    });
  }
};

module.exports = {
  registerNGO,
  getNGOs,
  getNGOById,
  updateNGO,
  deleteNGO,
};