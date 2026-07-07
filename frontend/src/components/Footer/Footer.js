import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-section">

          <h2>AI Food Waste Redistribution</h2>

          <p>
            Our mission is to reduce food waste by connecting donors,
            NGOs, and volunteers through an AI-powered platform.
          </p>

        </div>

        {/* Quick Links */}
        <div className="footer-section">

          <h3>Quick Links</h3>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
          </ul>

        </div>

        {/* Contact */}
        <div className="footer-section">

          <h3>Contact</h3>

          <p>Email: support@foodai.com</p>

          <p>Phone: +91 8309684225</p>

          <p>Hyderabad, Telangana</p>

        </div>

        {/* Social */}
        <div className="footer-section">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="#">🌐</a>

            <a href="#">📘</a>

            <a href="#">📷</a>

            <a href="#">💼</a>

          </div>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} AI Food Waste Redistribution System.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;