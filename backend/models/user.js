const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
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
      required: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    // =====================================
    // Role
    // =====================================

    role: {
      type: String,
      enum: [
        "Admin",
        "Donor",
        "NGO",
        "Volunteer",
      ],
      default: "Donor",
    },

    // =====================================
    // Address
    // =====================================

    address: {
      type: String,
      default: "",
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

    // =====================================
    // Profile
    // =====================================

    profileImage: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },

    dateOfBirth: {
      type: String,
      default: "",
    },

    // =====================================
    // Statistics
    // =====================================

    totalDonations: {
      type: Number,
      default: 0,
    },

    acceptedDonations: {
      type: Number,
      default: 0,
    },

    deliveredDonations: {
      type: Number,
      default: 0,
    },

    totalFoodDonated: {
      type: Number,
      default: 0,
    },

    // =====================================
    // Account
    // =====================================

    status: {
      type: String,
      enum: ["Active", "Blocked"],
      default: "Active",
    },

    verified: {
      type: Boolean,
      default: false,
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    // =====================================
    // AI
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
  mongoose.models.User || mongoose.model("User", userSchema);