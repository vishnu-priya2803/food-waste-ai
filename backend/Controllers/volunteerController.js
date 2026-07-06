const Volunteer = require("../models/Volunteer");

// Get all volunteers
const getVolunteers = async (req, res) => {
    try {
        const volunteers = await Volunteer.find();
        res.status(200).json(volunteers);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Add new volunteer
const addVolunteer = async (req, res) => {
    try {
        const volunteer = new Volunteer({
            name: req.body.name,
            phone: req.body.phone,
            email: req.body.email,
            location: req.body.location,
            availability: req.body.availability
        });

        await volunteer.save();

        res.status(201).json({
            success: true,
            message: "Volunteer Added Successfully",
            data: volunteer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get volunteer by ID
const getVolunteerById = async (req, res) => {
    try {
        const volunteer = await Volunteer.findById(req.params.id);

        if (!volunteer) {
            return res.status(404).json({
                success: false,
                message: "Volunteer not found"
            });
        }

        res.status(200).json(volunteer);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update volunteer
const updateVolunteer = async (req, res) => {
    try {
        const volunteer = await Volunteer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Volunteer Updated Successfully",
            data: volunteer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete volunteer
const deleteVolunteer = async (req, res) => {
    try {
        await Volunteer.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Volunteer Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getVolunteers,
    addVolunteer,
    getVolunteerById,
    updateVolunteer,
    deleteVolunteer
};