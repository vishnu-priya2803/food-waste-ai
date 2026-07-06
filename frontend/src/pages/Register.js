import Navbar from "../components/Navbar";

function Register() {
  return (
    <>
      <Navbar />

      <div style={{ width: "400px", margin: "40px auto" }}>
        <h2>Register</h2>

        <input type="text" placeholder="Name" /><br /><br />

        <input type="email" placeholder="Email" /><br /><br />

        <input type="text" placeholder="Phone Number" /><br /><br />

        <input type="password" placeholder="Password" /><br /><br />

        <select>
          <option>Donor</option>
          <option>NGO</option>
          <option>Volunteer</option>
        </select>

        <br /><br />

        <button>Register</button>
      </div>
    </>
  );
}

export default Register;