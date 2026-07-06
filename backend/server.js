require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");

const app = express();

// ======================================
// Connect Database
// ======================================

connectDB();

// ======================================
// Middlewares
// ======================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// ======================================
// Static Folder
// ======================================

app.use("/uploads", express.static("uploads"));

// ======================================
// Routes
// ======================================

const authRoutes = require("./routes/authRoutes");

const userRoutes = require("./routes/userRoutes");

const foodRoutes = require("./routes/foodRoutes");

const ngoRoutes = require("./routes/ngoRoutes");

const volunteerRoutes = require("./routes/volunteerRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const chatbotRoutes = require("./routes/chatbotRoutes");

const reportRoutes = require("./routes/reportRoutes");

// ======================================
// API Routes
// ======================================

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/food", foodRoutes);

app.use("/api/ngo", ngoRoutes);

app.use("/api/volunteer", volunteerRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/chatbot", chatbotRoutes);

app.use("/api/reports", reportRoutes);

// ======================================
// Home Route
// ======================================

app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "AI Food Waste Redistribution Backend Running Successfully"

    });

});

// ======================================
// 404 Route
// ======================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

// ======================================
// Error Handler
// ======================================

app.use((err, req, res, next) => {

    console.log(err);

    res.status(500).json({

        success: false,

        message: err.message

    });

});

// ======================================
// Start Server
// ======================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("------------------------------------");

    console.log(`🚀 Server Running on Port ${PORT}`);

    console.log(`🌐 http://localhost:${PORT}`);

    console.log("------------------------------------");

});