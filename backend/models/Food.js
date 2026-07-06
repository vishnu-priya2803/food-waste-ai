const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    foodName: {
      type: String,
      required: true,
    },

    quantity: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    expiry: {
      type: String,
      required: true,
    },

    donorName: {
      type: String,
      required: true,
    },

    donorPhone: {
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

    status: {
      type: String,
      enum: ["Available", "Accepted", "Delivered"],
      default: "Available",
    },

    aiNGO: {
      type: String,
      default: "",
    },

    volunteer: {
      type: String,
      default: "",
    },

    priority: {
      type: String,
      default: "Low",
    },

    pickupTime: {
      type: String,
      default: "",
    },
    receiverName: {
  type: String,
  default: "Not Assigned",
},

receiverPhone: {
  type: String,
  default: "",
},

receivedBy: {
  type: String,
  default: "None",
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Food", foodSchema);