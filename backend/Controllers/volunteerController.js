const Volunteer = require("../models/volunteer");
const Food = require("../models/Food");

// ==========================================
// Register Volunteer
// ==========================================

const addVolunteer = async (req, res) => {
  try {

    const volunteer = await Volunteer.create(req.body);

    res.status(201).json({
      success: true,
      message: "Volunteer Registered Successfully",
      volunteer,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get All Volunteers
// ==========================================

const getVolunteers = async (req, res) => {
  try {

    const volunteers = await Volunteer.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalVolunteers: volunteers.length,
      volunteers,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get Volunteer By ID
// ==========================================

const getVolunteerById = async (req, res) => {
  try {

    const volunteer = await Volunteer.findById(req.params.id);

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: "Volunteer Not Found",
      });
    }

    res.status(200).json({
      success: true,
      volunteer,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Update Volunteer
// ==========================================

const updateVolunteer = async (req, res) => {
  try {

    const volunteer = await Volunteer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: "Volunteer Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Volunteer Updated Successfully",
      volunteer,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Delete Volunteer
// ==========================================

const deleteVolunteer = async (req, res) => {
  try {

    const volunteer = await Volunteer.findByIdAndDelete(req.params.id);

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: "Volunteer Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Volunteer Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Assign Volunteer to Food
// ==========================================

const assignFood = async (req, res) => {
  try {

    const { volunteerName, pickupTime } = req.body;

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food Donation Not Found",
      });
    }

    food.volunteer = volunteerName;
    food.pickupTime = pickupTime;
    food.status = "Accepted";

    await food.save();

    res.status(200).json({
      success: true,
      message: "Volunteer Assigned Successfully",
      food,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Complete Delivery
// ==========================================

const completeDelivery = async (req, res) => {
  try {

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food Donation Not Found",
      });
    }

    food.status = "Delivered";

    await food.save();

    res.status(200).json({
      success: true,
      message: "Food Delivered Successfully",
      food,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Volunteer Dashboard
// ==========================================

const volunteerDashboard = async (req, res) => {
  try {

    const totalVolunteers = await Volunteer.countDocuments();

    const availableVolunteers = await Volunteer.countDocuments({
      status: "Available",
    });

    const busyVolunteers = await Volunteer.countDocuments({
      status: "Busy",
    });

    const deliveredFoods = await Food.countDocuments({
      status: "Delivered",
    });

    const assignedFoods = await Food.countDocuments({
      status: "Accepted",
    });

    const recentVolunteers = await Volunteer.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({

      success: true,

      dashboard: {

        totalVolunteers,

        availableVolunteers,

        busyVolunteers,

        assignedFoods,

        deliveredFoods

      },

      recentVolunteers

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }
};

// ==========================================
// Volunteer Statistics
// ==========================================

const volunteerStatistics = async (req, res) => {
  try {

    const bike = await Volunteer.countDocuments({
      vehicleType: "Bike",
    });

    const scooter = await Volunteer.countDocuments({
      vehicleType: "Scooter",
    });

    const car = await Volunteer.countDocuments({
      vehicleType: "Car",
    });

    const bicycle = await Volunteer.countDocuments({
      vehicleType: "Bicycle",
    });

    const other = await Volunteer.countDocuments({
      vehicleType: "Other",
    });

    res.status(200).json({

      success: true,

      statistics: {

        bike,

        scooter,

        car,

        bicycle,

        other

      }

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }
};

module.exports = {

  addVolunteer,

  getVolunteers,

  getVolunteerById,

  updateVolunteer,

  deleteVolunteer,

  assignFood,

  completeDelivery,

  volunteerDashboard,

  volunteerStatistics

};