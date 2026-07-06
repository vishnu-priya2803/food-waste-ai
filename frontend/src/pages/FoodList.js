import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

function FoodList() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
  try {
    const response = await API.get("/food");
    setFoods(response.data.foods);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1 align="center">Food Donations</h1>

        <table
          border="1"
          cellPadding="10"
          cellSpacing="0"
          width="100%"
          style={{ borderCollapse: "collapse" }}
        >
          <thead style={{ background: "#2E7D32", color: "white" }}>
            <tr>
              <th>S.No</th>
              <th>Food Name</th>
              <th>Quantity</th>
              <th>Location</th>
              <th>Expiry</th>
              <th>Donor</th>
              <th>Phone</th>
              <th>Food Type</th>
              <th>Status</th>
              <th>Receiver</th>
              <th>Receiver Phone</th>
              <th>Received By</th>
            </tr>
          </thead>

          <tbody>
            {foods.map((food, index) => (
              <tr key={food._id}>
                <td>{index + 1}</td>
                <td>{food.foodName}</td>
                <td>{food.quantity}</td>
                <td>{food.location}</td>
                <td>{food.expiry}</td>
                <td>{food.donorName}</td>
                <td>{food.donorPhone}</td>
                <td>{food.foodType}</td>
                <td>{food.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}

export default FoodList;