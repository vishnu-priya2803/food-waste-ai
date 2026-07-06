import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "700px",
          margin: "40px auto",
          padding: "30px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2E7D32",
          }}
        >
          Contact Us
        </h1>

        <p style={{ textAlign: "center" }}>
          We'd love to hear from you! Please fill out the form below.
        </p>

        <form>
          <label><b>Full Name</b></label>
          <br />
          <input
            type="text"
            placeholder="Enter your name"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label><b>Email</b></label>
          <br />
          <input
            type="email"
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label><b>Phone Number</b></label>
          <br />
          <input
            type="text"
            placeholder="Enter your phone number"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
            }}
          />

          <label><b>Message</b></label>
          <br />
          <textarea
            rows="5"
            placeholder="Type your message"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
            }}
          ></textarea>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#2E7D32",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Send Message
          </button>
        </form>

        <hr />

        <h3 style={{ color: "#2E7D32" }}>Project Contact</h3>

        <p>📍 Hyderabad, Telangana, India</p>

        <p>📧 support@foodwaste.com</p>

        <p>📞 +91 9876543210</p>

        <p>🌐 www.aifoodwaste.com</p>
      </div>

      <Footer />
    </>
  );
}

export default Contact;