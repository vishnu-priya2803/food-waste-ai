const express = require("express");
const router = express.Router();

const {
  getFoods,
  addFood,
  updateFood,
  deleteFood,
} = require("../Controllers/foodController");

router.get("/", getFoods);

router.post("/add", addFood);

router.put("/update/:id", updateFood);

router.delete("/delete/:id", deleteFood);

module.exports = router;