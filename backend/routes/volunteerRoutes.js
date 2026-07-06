const express = require("express");

const router = express.Router();

const {
    getVolunteers,
    addVolunteer,
    getVolunteerById,
    updateVolunteer,
    deleteVolunteer
} = require("../Controllers/volunteerController");

// Get all volunteers
router.get("/", getVolunteers);

// Get volunteer by ID
router.get("/:id", getVolunteerById);

// Add volunteer
router.post("/", addVolunteer);

// Update volunteer
router.put("/:id", updateVolunteer);

// Delete volunteer
router.delete("/:id", deleteVolunteer);

module.exports = router;