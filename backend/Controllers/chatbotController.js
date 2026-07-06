const chatbot = require("../AI/chatbot");
const Food = require("../models/Food");
const NGO = require("../models/NGO");
const Volunteer = require("../models/Volunteer");
const User = require("../models/User");

// ==========================================
// AI Chatbot Controller
// ==========================================

const askBot = async (req, res) => {
  try {
    const { message } = req.body;

    // Check message
    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please enter a message."
      });
    }

    const msg = message.toLowerCase();

    // ==========================================
    // Database Based Questions
    // ==========================================

    // Total Food
    if (
      msg.includes("how many food") ||
      msg.includes("food available") ||
      msg.includes("total food")
    ) {

      const totalFood = await Food.countDocuments();

      return res.json({
        success: true,
        reply: `There are currently ${totalFood} food donations available.`
      });

    }

    // NGOs
    if (
      msg.includes("how many ngo") ||
      msg.includes("total ngo")
    ) {

      const ngoCount = await NGO.countDocuments();

      return res.json({
        success: true,
        reply: `There are ${ngoCount} registered NGOs.`
      });

    }

    // Volunteers
    if (
      msg.includes("how many volunteer") ||
      msg.includes("total volunteer")
    ) {

      const volunteerCount = await Volunteer.countDocuments();

      return res.json({
        success: true,
        reply: `There are ${volunteerCount} volunteers registered.`
      });

    }

    // Users
    if (
      msg.includes("how many user") ||
      msg.includes("total user")
    ) {

      const userCount = await User.countDocuments();

      return res.json({
        success: true,
        reply: `There are ${userCount} registered users.`
      });

    }

    // Delivered Food
    if (
      msg.includes("delivered food")
    ) {

      const delivered = await Food.countDocuments({
        status: "Delivered"
      });

      return res.json({
        success: true,
        reply: `${delivered} food donations have been delivered successfully.`
      });

    }

    // Available Food
    if (
      msg.includes("available food")
    ) {

      const available = await Food.countDocuments({
        status: "Available"
      });

      return res.json({
        success: true,
        reply: `${available} food donations are currently available.`
      });

    }

    // ==========================================
    // Default AI Reply
    // ==========================================

    const reply = chatbot(message);

    res.status(200).json({
      success: true,
      userMessage: message,
      reply
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Chatbot Error",
      error: error.message
    });

  }
};

module.exports = {
  askBot
};