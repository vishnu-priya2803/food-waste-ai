import React from "react";
import { Link } from "react-router-dom";

function DonorDashboard() {

  return (

    <div style={{ padding: "40px" }}>

      <h1 style={{ color: "#2E7D32" }}>
        Donor Dashboard
      </h1>

      <br />

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >

        <div style={cardStyle}>
          <h2>25</h2>
          <p>Total Donations</p>
        </div>

        <div style={cardStyle}>
          <h2>18</h2>
          <p>Delivered</p>
        </div>

        <div style={cardStyle}>
          <h2>7</h2>
          <p>Pending</p>
        </div>

      </div>

      <br />

      <Link to="/donor/donate">

        <button style={buttonStyle}>
          Donate New Food
        </button>

      </Link>

      <Link to="/donor/history">

        <button
          style={{
            ...buttonStyle,
            marginLeft: "15px"
          }}
        >
          View Donation History
        </button>

      </Link>

    </div>

  );
}

const cardStyle = {
  background: "#E8F5E9",
  padding: "20px",
  width: "220px",
  textAlign: "center",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,.1)"
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#2E7D32",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default DonorDashboard;