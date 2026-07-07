import React from "react";
import "./Hero.css";

// Replace this with your own image if available
import heroImage from "../../assets/images/hero.jpg";

function Hero() {

  return (

    <section className="hero">

      <div className="hero-left">

        <h1>

          AI Food Waste Redistribution System

        </h1>

        <p>

          Reduce food waste by connecting donors,
          NGOs, volunteers, and beneficiaries through
          an AI-powered platform.

        </p>

        <div className="hero-buttons">

          <a href="/donate">

            <button className="donate-btn">

              Donate Food

            </button>

          </a>

          <a href="/about">

            <button className="learn-btn">

              Learn More

            </button>

          </a>

        </div>

      </div>

      <div className="hero-right">

        <img
          src={heroImage}
          alt="Food Donation"
        />

      </div>

    </section>

  );

}

export default Hero;