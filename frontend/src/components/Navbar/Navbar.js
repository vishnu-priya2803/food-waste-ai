import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const token = localStorage.getItem("token");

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

        <li><Link to="/">Home</Link></li>

        {!token ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/donor/donate">Donate Food</Link></li>
            <li><Link to="/ngo/dashboard">NGOs</Link></li>
            <li><Link to="/volunteer/dashboard">Volunteers</Link></li>
            <li><Link to="/admin/dashboard">Dashboard</Link></li>
            <li><Link to="/tracking">Tracking</Link></li>
            <li><Link to="/ngo/profile">Profile</Link></li>

            <li>
              <button
                className="logout-btn"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          </>
        )}

      </ul>

    </nav>
  );
}

export default Navbar;