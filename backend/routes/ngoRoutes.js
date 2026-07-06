const express = require("express");
const router = express.Router();

const {
  registerNGO,
  getNGOs,
  getNGOById,
  updateNGO,
  deleteNGO,
} = require("../Controllers/ngoController");

const authMiddleware = require("../middleware/authMiddleware");

// Register NGO
router.post("/register", registerNGO);

// Get All NGOs
router.get("/all", getNGOs);

// Get NGO By ID
router.get("/:id", getNGOById);

// Update NGO
router.put("/update/:id", authMiddleware, updateNGO);

// Delete NGO
router.delete("/delete/:id", authMiddleware, deleteNGO);

module.exports = router;