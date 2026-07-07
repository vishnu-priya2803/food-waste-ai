import React from "react";
import "./Sidebar.css";

function Sidebar() {

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };

  return (

    <div className="sidebar">

      <h2 className="sidebar-title">

        🍱 Food AI

      </h2>

      <ul>

        <li>

          <a href="/dashboard">

            🏠 Dashboard

          </a>

        </li>

        <li>

          <a href="/food">

            🍱 Food Donations

          </a>

        </li>

        <li>

          <a href="/ngo">

            🏢 NGOs

          </a>

        </li>

        <li>

          <a href="/volunteer">

            🚴 Volunteers

          </a>

        </li>

        <li>

          <a href="/users">

            👤 Users

          </a>

        </li>

        <li>

          <a href="/tracking">

            📍 Live Tracking

          </a>

        </li>

        <li>

          <a href="/chatbot">

            🤖 AI Chatbot

          </a>

        </li>

        <li>

          <a href="/reports">

            📊 Reports

          </a>

        </li>

        <li>

          <a href="/settings">

            ⚙ Settings

          </a>

        </li>

      </ul>

      <button
        className="logout-btn"
        onClick={logout}
      >

        🚪 Logout

      </button>

    </div>

  );

}

export default Sidebar;