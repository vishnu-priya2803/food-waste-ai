import Navbar from "../components/Navbar";

function DonateFood() {
  return (
    <>
      <Navbar />

      <div style={{ width: "500px", margin: "40px auto" }}>
        <h2>Donate Food</h2>

        <input type="text" placeholder="Food Name" /><br /><br />

        <input type="number" placeholder="Quantity" /><br /><br />

        <input type="text" placeholder="Location" /><br /><br />

        <input type="datetime-local" /><br /><br />

        <textarea placeholder="Description"></textarea><br /><br />

        <button>Donate</button>
      </div>
    </>
  );
}

export default DonateFood;