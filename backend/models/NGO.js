const mongoose = require("mongoose");

const ngoSchema = new mongoose.Schema(
  {
    // =====================================
    // NGO Basic Information
    // =====================================

    ngoName: {
      type: String,
      required: true,
      trim: true,
    },

    registrationNumber: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      default: "",
    },

    // =====================================
    // Address
    // =====================================

    address: {
      type: String,
      required: true,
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
    // NGO Information
    // =====================================

    description: {
      type: String,
      default: "",
    },

    website: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    // =====================================
    // Food Information
    // =====================================

    acceptedFoodType: {
      type: String,
      enum: ["Veg", "Non-Veg", "Both"],
      default: "Both",
    },

    storageCapacity: {
      type: Number,
      default: 0,
    },

    currentFoodStock: {
      type: Number,
      default: 0,
    },

    // =====================================
    // Statistics
    // =====================================

    totalFoodAccepted: {
      type: Number,
      default: 0,
    },

    totalFoodDelivered: {
      type: Number,
      default: 0,
    },

    totalVolunteers: {
      type: Number,
      default: 0,
    },

    rating: {
      type: Number,
      default: 5,
    },

    reviews: {
      type: Number,
      default: 0,
    },

    // =====================================
    // Status
    // =====================================

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    verified: {
      type: Boolean,
      default: false,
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
    }
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.NGO || mongoose.model("NGO", ngoSchema);