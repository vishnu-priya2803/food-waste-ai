import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>Our Features</h2>

        <h3>🍱 Donate Excess Food</h3>
        <p>Share your leftover food with nearby NGOs.</p>

        <h3>🤖 AI Food Matching</h3>
        <p>Automatically matches donors with NGOs.</p>

        <h3>🚚 Fast Delivery</h3>
        <p>Quick pickup and delivery using volunteers.</p>
      </div>

      <Footer />
    </>
  );
}

export default Home;