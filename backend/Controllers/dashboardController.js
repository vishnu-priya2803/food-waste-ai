const Food = require("../models/Food");
const NGO = require("../models/ngo");
const Volunteer = require("../models/volunteer");

const getDashboard = async (req, res) => {
  try {

    const totalFood = await Food.countDocuments();

    const availableFood = await Food.countDocuments({
      status: "Available",
    });

    const deliveredFood = await Food.countDocuments({
      status: "Delivered",
    });

    const ngoCount = await NGO.countDocuments();

    const volunteerCount = await Volunteer.countDocuments();

    res.json({
      success: true,

      dashboard: {

        totalFood,

        availableFood,

        deliveredFood,

        ngoCount,

        volunteerCount

      }

    });

  }

  catch (err) {

    res.status(500).json({

      success:false,

      message:err.message

    });

  }

};

module.exports={

getDashboard

};