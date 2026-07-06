const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const foodRoutes = require("./routes/foodRoutes");
const ngoRoutes = require("./routes/ngoRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const dashboardRoutes=require("./routes/dashboardRoutes");
const chatbotRoutes=require("./routes/chatbotRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.send("AI Food Waste Redistribution Backend Running");

});

app.use("/api/users", userRoutes);

app.use("/api/food", foodRoutes);

app.use("/api/ngo", ngoRoutes);

app.use("/api/volunteer", volunteerRoutes);
app.use("/api/dashboard",dashboardRoutes);
app.use("/api/chatbot",chatbotRoutes);


const Food = require("./models/Food");

app.get("/foods-table", async (req, res) => {
  const foods = await Food.find();

  let html = `
  <html>
  <head>
  <title>Food Donations</title>

  <style>

  body{
      font-family:Arial;
      background:#f5f5f5;
      padding:20px;
  }

  table{
      width:100%;
      border-collapse:collapse;
      background:white;
  }

  th{
      background:green;
      color:white;
      padding:10px;
  }

  td{
      border:1px solid #ccc;
      padding:10px;
      text-align:center;
  }

  h1{
      text-align:center;
  }

  </style>

  </head>

  <body>

  <h1>Food Donation Details</h1>

  <table>

  <tr>

  <th>Food</th>
  <th>Quantity</th>
  <th>Location</th>
  <th>Donor</th>
  <th>Phone</th>
  <th>Food Type</th>
  <th>Status</th>
  <th>Receiver</th>

  </tr>
  `;

  foods.forEach(food => {

    html += `

    <tr>

    <td>${food.foodName}</td>

    <td>${food.quantity}</td>

    <td>${food.location}</td>

    <td>${food.donorName}</td>

    <td>${food.donorPhone}</td>

    <td>${food.foodType}</td>

    <td>${food.status}</td>

    <td>${food.receiverName}</td>

    </tr>

    `;
  });

  html += `
  </table>
  </body>
  </html>
  `;

  res.send(html);

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server Running on Port ${PORT}`);

});