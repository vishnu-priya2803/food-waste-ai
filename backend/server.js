const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const app = express();

connectDB();

app.use(cors());
app.use(authMiddleware);
app.use("/api/users", userRoutes);
app.use(express.json());

app.get("/", (req, res) => {
    res.send("AI Food Waste Redistribution Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});