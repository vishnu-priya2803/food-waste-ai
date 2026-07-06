function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#2E7D32",
        color: "white",
        padding: "30px",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}
      >
        {/* Project Information */}
        <div>
          <h2>AI Food Waste Redistribution</h2>
          <p>
            Reducing food waste by connecting donors,
            NGOs, and volunteers using AI.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3>Quick Links</h3>
          <p>🏠 Home</p>
          <p>🍱 Donate Food</p>
          <p>📋 Available Food</p>
          <p>👥 NGOs</p>
          <p>🚚 Volunteers</p>
        </div>

        {/* Contact */}
        <div>
          <h3>Contact Us</h3>
          <p>📍 Hyderabad, Telangana</p>
          <p>📧 support@foodwaste.com</p>
          <p>📞 +91 9876543210</p>
        </div>
      </div>

      <hr
        style={{
          margin: "20px 0",
          borderColor: "white",
        }}
      />

      <div style={{ textAlign: "center" }}>
        <p>
          © 2026 AI Food Waste Redistribution System.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;