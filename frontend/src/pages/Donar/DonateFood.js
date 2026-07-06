import { useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function DonateFood() {
  const [foodData, setFoodData] = useState({
    foodName: "",
    quantity: "",
    location: "",
    expiry: "",
    donorName: "",
    donorPhone: "",
    foodType: "Veg",
    description: "",
  });

  const handleChange = (e) => {
    setFoodData({
      ...foodData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/food/add", foodData);
      window.location.href = "/foodlist";

      alert(response.data.message);

      setFoodData({
        foodName: "",
        quantity: "",
        location: "",
        expiry: "",
        donorName: "",
        donorPhone: "",
        foodType: "Veg",
        description: "",
      });
    } catch (error) {
      console.log(error);
      alert("Food Donation Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "600px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "10px",
          backgroundColor: "#f5f5f5",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2E7D32",
          }}
        >
          Donate Food
        </h1>

        <form onSubmit={handleSubmit}>

          <label>Food Name</label>

          <input
            type="text"
            name="foodName"
            value={foodData.foodName}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <label>Quantity</label>

          <input
            type="text"
            name="quantity"
            value={foodData.quantity}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <label>Location</label>

          <input
            type="text"
            name="location"
            value={foodData.location}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <label>Expiry Time</label>

          <input
            type="text"
            name="expiry"
            value={foodData.expiry}
            onChange={handleChange}
            placeholder="Example: Today 8 PM"
            required
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <label>Donor Name</label>

          <input
            type="text"
            name="donorName"
            value={foodData.donorName}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <label>Donor Phone</label>

          <input
            type="text"
            name="donorPhone"
            value={foodData.donorPhone}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <label>Food Type</label>

          <select
            name="foodType"
            value={foodData.foodType}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          >
            <option>Veg</option>
            <option>Non-Veg</option>
          </select>

          <label>Description</label>

          <textarea
            name="description"
            value={foodData.description}
            onChange={handleChange}
            rows="4"
            style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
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
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Donate Food
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default DonateFood;