import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DashboardCards.css";


function DashboardCards() {

  const [dashboard, setDashboard] = useState({
    totalFood: 0,
    availableFood: 0,
    deliveredFood: 0,
    ngoCount: 0,
    volunteerCount: 0,
    userCount: 0,
  });

  useEffect(() => {
    getDashboard();
  }, []);

  const getDashboard = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/dashboard",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(res.data);   // <-- Add this line

    console.log("Dashboard API Response:", res.data);
setDashboard(res.data.dashboard);

  } catch (error) {
    console.log(error);
  }
};
  return (

    <div className="dashboard-cards">

      <div className="dashboard-card">
        <h2>🍱</h2>
        <h3>{dashboard.totalFood}</h3>
        <p>Total Food</p>
      </div>

      <div className="dashboard-card">
        <h2>✅</h2>
        <h3>{dashboard.availableFood}</h3>
        <p>Available Food</p>
      </div>

      <div className="dashboard-card">
        <h2>🚚</h2>
        <h3>{dashboard.deliveredFood}</h3>
        <p>Delivered Food</p>
      </div>

      <div className="dashboard-card">
        <h2>🏢</h2>
        <h3>{dashboard.ngoCount}</h3>
        <p>NGOs</p>
      </div>

      <div className="dashboard-card">
        <h2>🚴</h2>
        <h3>{dashboard.volunteerCount}</h3>
        <p>Volunteers</p>
      </div>

      <div className="dashboard-card">
        <h2>👤</h2>
        <h3>{dashboard.userCount}</h3>
        <p>Users</p>
      </div>

    </div>

  );
}

export default DashboardCards;