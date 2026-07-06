import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Contact Us</h2>

        <p>Email: support@foodwaste.com</p>

        <p>Phone: +91 9876543210</p>

        <p>Address: Hyderabad, Telangana</p>
      </div>

      <Footer />
    </>
  );
}

export default Contact;