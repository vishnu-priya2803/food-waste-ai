const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema(
  {
    // =====================================
    // Basic Information
    // =====================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    // =====================================
    // Address
    // =====================================

    address: {
      type: String,
      default: "",
    },

    area: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    latitude: {
      type: Number,
      default: 0,
    },

    longitude: {
      type: Number,
      default: 0,
    },

    // =====================================
    // Vehicle Information
    // =====================================

    vehicleType: {
      type: String,
      enum: [
        "Bike",
        "Scooter",
        "Car",
        "Bicycle",
        "Other"
      ],
      default: "Bike",
    },

    vehicleNumber: {
      type: String,
      default: "",
    },

    drivingLicense: {
      type: String,
      default: "",
    },

    // =====================================
    // Delivery Information
    // =====================================

    assignedFood: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Food",
      default: null,
    },

    totalDeliveries: {
      type: Number,
      default: 0,
    },

    completedDeliveries: {
      type: Number,
      default: 0,
    },

    // =====================================
    // Volunteer Status
    // =====================================

    status: {
      type: String,
      enum: [
        "Available",
        "Busy",
        "Offline"
      ],
      default: "Available",
    },

    // =====================================
    // Live Tracking
    // =====================================

    currentLatitude: {
      type: Number,
      default: 0,
    },

    currentLongitude: {
      type: Number,
      default: 0,
    },

    lastLocationUpdate: {
      type: Date,
      default: Date.now,
    },

    // =====================================
    // Profile
    // =====================================

    profileImage: {
      type: String,
      default: "",
    },

    verified: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 5,
    },

    // =====================================
    // AI Recommendation
    // =====================================

    aiScore: {
      type: Number,
      default: 0,
    },

    aiRecommendation: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Volunteer || mongoose.model("Volunteer", volunteerSchema);