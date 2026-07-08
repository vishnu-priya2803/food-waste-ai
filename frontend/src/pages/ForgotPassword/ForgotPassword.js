import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password reset link sent to your email.");
  };

  return (
    <div className="forgot-container">

      <div className="forgot-card">

        <h1>Forgot Password</h1>

        <p>Enter your registered email.</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Send Reset Link
          </button>

        </form>

        <br />

        <Link to="/login">
          Back to Login
        </Link>

        <br />
        <br />

        <Link to="/">
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default ForgotPassword;