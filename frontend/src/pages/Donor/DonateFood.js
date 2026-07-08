import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function DonateFood() {

  const [formData, setFormData] = useState({
    foodName: "",
    quantity: "",
    foodType: "Veg",
    expiry: "",
    donorName: "",
    donorPhone: "",
    donorEmail: "",
    location: "",
    status: "Available"
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/food",
        formData
      );

      alert("Food Donated Successfully");

      setFormData({
        foodName: "",
        quantity: "",
        foodType: "Veg",
        expiry: "",
        donorName: "",
        donorPhone: "",
        donorEmail: "",
        location: "",
        status: "Available"
      });

    } catch (error) {

      console.log(error);

      alert("Donation Failed");

    }

  };

  return (

    <div style={{ padding: "40px" }}>

      <Link to="/">
        <button style={buttonStyle}>
          ← Back to Home
        </button>
      </Link>

      <h1 style={{ color: "#2E7D32" }}>
        Donate Food
      </h1>

      <form onSubmit={handleSubmit}>

        <input
          name="foodName"
          placeholder="Food Name"
          value={formData.foodName}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <select
          name="foodType"
          value={formData.foodType}
          onChange={handleChange}
          style={inputStyle}
        >
          <option>Veg</option>
          <option>Non-Veg</option>
        </select>

        <input
          type="datetime-local"
          name="expiry"
          value={formData.expiry}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          name="donorName"
          placeholder="Donor Name"
          value={formData.donorName}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          name="donorPhone"
          placeholder="Donor Phone"
          value={formData.donorPhone}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          name="donorEmail"
          placeholder="Donor Email"
          value={formData.donorEmail}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          style={inputStyle}
        >
          <option>Available</option>
          <option>Cancelled</option>
        </select>

        <button type="submit" style={buttonStyle}>
          Donate Food
        </button>

      </form>

    </div>

  );

}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#2E7D32",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginBottom: "15px"
};

export default DonateFood;