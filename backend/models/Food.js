const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    // ===========================
    // Food Details
    // ===========================
    foodName: {
      type: String,
      required: true,
      trim: true,
    },

    quantity: {
      type: String,
      required: true,
    },

    foodType: {
      type: String,
      enum: ["Veg", "Non-Veg"],
      default: "Veg",
    },

    description: {
      type: String,
      default: "",
    },

    expiry: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    // ===========================
    // Donor Details
    // ===========================

    donorName: {
      type: String,
      required: true,
    },

    donorPhone: {
      type: String,
      required: true,
    },

    donorEmail: {
      type: String,
      default: "",
    },

    // ===========================
    // Location
    // ===========================

    location: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      default: "",
    },

    state: {
      type: String,
      default: "",
    },

    pincode: {
      type: String,
      default: "",
    },

    latitude: {
      type: Number,
      default: 0,
    },

    longitude: {
      type: Number,
      default: 0,
    },

    // ===========================
    // Food Status
    // ===========================

    status: {
      type: String,
      enum: [
        "Available",
        "Accepted",
        "Picked Up",
        "Out For Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Available",
    },

    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Low",
    },

    // ===========================
    // NGO
    // ===========================

    aiNGO: {
      type: String,
      default: "",
    },

    ngoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "NGO",
      default: null,
    },

    // ===========================
    // Volunteer
    // ===========================

    volunteer: {
      type: String,
      default: "",
    },

    volunteerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Volunteer",
      default: null,
    },

    pickupTime: {
      type: String,
      default: "",
    },

    deliveredTime: {
      type: String,
      default: "",
    },

    // ===========================
    // AI Recommendation
    // ===========================

    aiScore: {
      type: Number,
      default: 0,
    },

    aiReason: {
      type: String,
      default: "",
    },

    // ===========================
    // Tracking
    // ===========================

    trackingStatus: {
      type: String,
      default: "Waiting",
    },

    trackingLatitude: {
      type: Number,
      default: 0,
    },

    trackingLongitude: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Food || mongoose.model("Food", foodSchema);