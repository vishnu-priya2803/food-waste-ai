const express = require("express");

const router = express.Router();

const { askBot } = require("../Controllers/chatbotController");

// ==========================================
// AI Chatbot Route
// ==========================================

// Send Message to Chatbot
router.post("/", askBot);

module.exports = router;