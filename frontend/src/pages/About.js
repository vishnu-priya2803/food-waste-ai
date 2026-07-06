import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>About Us</h2>

        <p>
          AI Food Waste Redistribution helps connect food donors,
          NGOs, and volunteers to reduce food waste and feed
          people in need.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default About;