import React from "react";
import "./Navbar.css";

function Navbar() {

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };

  return (

    <nav className="navbar">

      <div className="logo">

        🍱 AI Food Waste

      </div>

      <ul className="nav-links">

        <li>
          <a href="/">Home</a>
        </li>

        <li>
          <a href="/donate">Donate Food</a>
        </li>

        <li>
          <a href="/ngo">NGOs</a>
        </li>

        <li>
          <a href="/volunteer">Volunteers</a>
        </li>

        <li>
          <a href="/dashboard">Dashboard</a>
        </li>

        <li>
          <a href="/tracking">Tracking</a>
        </li>

        <li>
          <a href="/profile">Profile</a>
        </li>

      </ul>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>

    </nav>

  );

}

export default Navbar;