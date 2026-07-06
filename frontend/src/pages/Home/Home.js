import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <div
        style={{
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2E7D32" }}>
          Our Services
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#fff",
            }}
          >
            <h3>🍱 Donate Food</h3>
            <p>
              Donate excess food from homes, hotels, restaurants,
              and events.
            </p>
          </div>

          <div
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#fff",
            }}
          >
            <h3>🏢 NGO Support</h3>
            <p>
              NGOs can request and collect available food for
              people in need.
            </p>
          </div>

          <div
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#fff",
            }}
          >
            <h3>🚚 Volunteers</h3>
            <p>
              Volunteers help pick up and deliver food quickly
              and safely.
            </p>
          </div>

          <div
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              backgroundColor: "#fff",
            }}
          >
            <h3>🤖 AI Recommendation</h3>
            <p>
              AI recommends the nearest NGO and assigns volunteers
              based on food expiry and location.
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#E8F5E9",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2E7D32" }}>
          Project Statistics
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          <div>
            <h1 style={{ color: "#2E7D32" }}>500+</h1>
            <p>Food Donations</p>
          </div>

          <div>
            <h1 style={{ color: "#2E7D32" }}>50+</h1>
            <p>Registered NGOs</p>
          </div>

          <div>
            <h1 style={{ color: "#2E7D32" }}>100+</h1>
            <p>Volunteers</p>
          </div>

          <div>
            <h1 style={{ color: "#2E7D32" }}>1000+</h1>
            <p>Families Helped</p>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2E7D32" }}>
          Why Choose Our Platform?
        </h2>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            fontSize: "18px",
            lineHeight: "2",
          }}
        >
          <li>✅ Reduce Food Waste</li>
          <li>✅ Help Hungry People</li>
          <li>✅ AI-Based Food Distribution</li>
          <li>✅ Fast Food Pickup</li>
          <li>✅ Real-Time Tracking</li>
          <li>✅ Secure Login System</li>
        </ul>
      </div>

      <Footer />
    </>
  );
}

export default Home;