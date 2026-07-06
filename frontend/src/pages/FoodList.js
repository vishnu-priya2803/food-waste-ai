import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";

function FoodList() {

  const foods = [
    {
      name: "Rice",
      quantity: "10 Kg",
      expiry: "8 PM",
      location: "Hyderabad"
    },
    {
      name: "Biryani",
      quantity: "20 Boxes",
      expiry: "9 PM",
      location: "Kukatpally"
    }
  ];

  return (
    <>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>Available Food</h2>

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {foods.map((food, index) => (
          <FoodCard key={index} food={food} />
        ))}
      </div>
    </>
  );
}

export default FoodList;