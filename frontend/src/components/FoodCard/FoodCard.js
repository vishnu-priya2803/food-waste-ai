import React from "react";
import axios from "axios";
import "./FoodCard.css";

function FoodCard({ food, refreshFoods }) {

  const token = localStorage.getItem("token");

  // ==========================
  // Accept Food
  // ==========================

  const acceptFood = async () => {

    try {

      await axios.put(

        `http://localhost:5000/api/food/accept/${food._id}`,

        {},

        {

          headers: {

            Authorization: `Bearer ${token}`

          }

        }

      );

      alert("Food Accepted Successfully");

      refreshFoods();

    }

    catch (error) {

      console.log(error);

      alert("Unable to accept food");

    }

  };

  // ==========================
  // Delete Food
  // ==========================

  const deleteFood = async () => {

    if (!window.confirm("Delete this food donation?"))

      return;

    try {

      await axios.delete(

        `http://localhost:5000/api/food/${food._id}`,

        {

          headers: {

            Authorization: `Bearer ${token}`

          }

        }

      );

      alert("Food Deleted");

      refreshFoods();

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="food-card">

      <img

        src={
          food.image
            ? `http://localhost:5000/uploads/food/${food.image}`
            : "https://via.placeholder.com/300x180"
        }

        alt={food.foodName}

      />

      <div className="food-content">

        <h2>{food.foodName}</h2>

        <p>

          <b>Quantity:</b> {food.quantity}

        </p>

        <p>

          <b>Food Type:</b> {food.foodType}

        </p>

        <p>

          <b>Location:</b> {food.location}

        </p>

        <p>

          <b>Expiry:</b> {food.expiry}

        </p>

        <p>

          <b>Donor:</b> {food.donorName}

        </p>

        <p>

          <b>Status:</b>

          <span className="status">

            {food.status}

          </span>

        </p>

        <div className="food-buttons">

          {food.status === "Available" && (

            <button

              className="accept-btn"

              onClick={acceptFood}

            >

              Accept

            </button>

          )}

          <button

            className="delete-btn"

            onClick={deleteFood}

          >

            Delete

          </button>

        </div>

      </div>

    </div>

  );

}

export default FoodCard;