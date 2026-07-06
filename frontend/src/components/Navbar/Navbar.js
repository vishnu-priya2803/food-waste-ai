import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#2E7D32",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Logo */}
      <h2
        style={{
          color: "white",
          margin: 0,
        }}
      >
        🍱 AI Food Waste
      </h2>

      {/* Navigation Links */}
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          Home
        </Link>

        <Link
          to="/donate"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          Donate Food
        </Link>

        <Link
          to="/foods"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          Food List
        </Link>

        <Link
          to="/dashboard"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          About
        </Link>

        <Link
          to="/contact"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          Contact
        </Link>

        <Link
          to="/login"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "20px",
          }}
        >
          Login
        </Link>

        <Link
          to="/register"
          style={{
            backgroundColor: "#FF9800",
            color: "white",
            padding: "8px 15px",
            borderRadius: "5px",
            textDecoration: "none",
          }}
        >
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;