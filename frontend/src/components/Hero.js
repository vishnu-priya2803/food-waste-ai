import { Link } from "react-router-dom";

function Hero() {
  return (
    <div
      style={{
        background: "linear-gradient(to right, #2E7D32, #4CAF50)",
        color: "white",
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          marginBottom: "20px",
        }}
      >
        AI Food Waste Redistribution
      </h1>

      <h2 style={{ marginBottom: "10px" }}>
        Reduce Food Waste
      </h2>

      <h2 style={{ marginBottom: "30px" }}>
        Feed Hungry People
      </h2>

      <p
        style={{
          fontSize: "18px",
          maxWidth: "700px",
          margin: "0 auto 30px",
        }}
      >
        Donate surplus food from homes, restaurants, and events.
        Our AI system connects donors, NGOs, and volunteers to
        ensure food reaches people in need before it expires.
      </p>

      <div>
        <Link to="/donate">
          <button
            style={{
              padding: "12px 25px",
              margin: "10px",
              backgroundColor: "#FF9800",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            Donate Food
          </button>
        </Link>

        <Link to="/foods">
          <button
            style={{
              padding: "12px 25px",
              margin: "10px",
              backgroundColor: "white",
              color: "#2E7D32",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            View Available Food
          </button>
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "50px",
          gap: "30px",
        }}
      >
        <div>
          <h2>🍱 500+</h2>
          <p>Food Donations</p>
        </div>

        <div>
          <h2>🏢 50+</h2>
          <p>Registered NGOs</p>
        </div>

        <div>
          <h2>🚚 100+</h2>
          <p>Volunteers</p>
        </div>

        <div>
          <h2>❤️ 1000+</h2>
          <p>Families Helped</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;