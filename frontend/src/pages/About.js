import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1000px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2E7D32",
          }}
        >
          About AI Food Waste Redistribution
        </h1>

        <p
          style={{
            fontSize: "18px",
            textAlign: "justify",
            lineHeight: "1.8",
          }}
        >
          AI Food Waste Redistribution is a smart web application
          developed to reduce food waste by connecting food donors,
          NGOs, and volunteers. Every day, large quantities of
          edible food are wasted while many people struggle to
          access nutritious meals. This platform helps bridge that gap.
        </p>

        <br />

        <h2 style={{ color: "#2E7D32" }}>
          🎯 Our Mission
        </h2>

        <p>
          Our mission is to minimize food waste and ensure that
          surplus food reaches people in need quickly and safely.
        </p>

        <br />

        <h2 style={{ color: "#2E7D32" }}>
          🤖 AI Features
        </h2>

        <ul>
          <li>Food Expiry Prediction</li>
          <li>Nearest NGO Recommendation</li>
          <li>Volunteer Assignment</li>
          <li>Food Priority Detection</li>
          <li>Food Distribution Analytics</li>
        </ul>

        <br />

        <h2 style={{ color: "#2E7D32" }}>
          🌟 Key Features
        </h2>

        <ul>
          <li>Food Donation</li>
          <li>Food Request</li>
          <li>NGO Registration</li>
          <li>Volunteer Management</li>
          <li>Real-Time Food Tracking</li>
          <li>Secure Login System</li>
          <li>Dashboard Reports</li>
        </ul>

        <br />

        <h2 style={{ color: "#2E7D32" }}>
          💻 Technologies Used
        </h2>

        <ul>
          <li>React.js</li>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>MongoDB</li>
          <li>Axios</li>
          <li>Bootstrap</li>
        </ul>

        <br />

        <h2 style={{ color: "#2E7D32" }}>
          ❤️ Benefits
        </h2>

        <ul>
          <li>Reduces Food Waste</li>
          <li>Supports NGOs</li>
          <li>Helps Hungry People</li>
          <li>Encourages Social Responsibility</li>
          <li>Fast and Efficient Food Distribution</li>
        </ul>
      </div>

      <Footer />
    </>
  );
}

export default About;