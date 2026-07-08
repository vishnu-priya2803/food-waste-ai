import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <h1>AI Food Waste Redistribution System</h1>

      <p>
        Connecting Donors, NGOs, Volunteers and People
        through Artificial Intelligence.
      </p>

      <Link to="/donor/donate">
  <button>Donate Food</button>
</Link>

    </section>
  );
}

export default Hero;