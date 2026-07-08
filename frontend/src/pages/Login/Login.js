import React, { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { Link } from "react-router-dom";

function Login() {

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await login(formData);

    console.log(res);

    if (res.success) {
      alert("Login Successful");
      window.location.href = "/";
    } else {
      alert(res.message);
    }
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <p>
  <Link to="/forgot-password">
    Forgot Password?
  </Link>
</p>

        <br /><br />

        <button type="submit">
          Login
        </button>
        <p style={{ marginTop: "15px" }}>
  <Link to="/">← Back to Home</Link>
</p>

      </form>
    </div>
  );
}

export default Login;