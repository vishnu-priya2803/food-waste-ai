import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FoodTable.css";

function FoodTable() {

  const [foods, setFoods] = useState([]);

  const token = localStorage.getItem("token");

  // ===============================
  // Get All Foods
  // ===============================

  const getFoods = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/food"
      );

      setFoods(res.data.foods);

    }

    catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    getFoods();

  }, []);

  // ===============================
  // Accept Food
  // ===============================

  const acceptFood = async (id) => {

    try {

      await axios.put(

        `http://localhost:5000/api/food/accept/${id}`,

        {},

        {

          headers: {

            Authorization: `Bearer ${token}`

          }

        }

      );

      alert("Food Accepted Successfully");

      getFoods();

    }

    catch (error) {

      console.log(error);

      alert("Unable to Accept");

    }

  };

  // ===============================
  // Delete Food
  // ===============================

  const deleteFood = async (id) => {

    if (!window.confirm("Delete this donation?"))

      return;

    try {

      await axios.delete(

        `http://localhost:5000/api/food/${id}`,

        {

          headers: {

            Authorization: `Bearer ${token}`

          }

        }

      );

      alert("Deleted Successfully");

      getFoods();

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="food-table-container">

      <h2>Food Donations</h2>

      <table>

        <thead>

          <tr>

            <th>Image</th>

            <th>Food</th>

            <th>Quantity</th>

            <th>Type</th>

            <th>Location</th>

            <th>Expiry</th>

            <th>Donor</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            foods.map((food) => (

              <tr key={food._id}>

                <td>

                  <img

                    src={
                      food.image
                        ? `http://localhost:5000/uploads/food/${food.image}`
                        : "https://via.placeholder.com/70"
                    }

                    alt={food.foodName}

                    className="food-image"

                  />

                </td>

                <td>{food.foodName}</td>

                <td>{food.quantity}</td>

                <td>{food.foodType}</td>

                <td>{food.location}</td>

                <td>{food.expiry}</td>

                <td>{food.donorName}</td>

                <td>

                  <span className="status">

                    {food.status}

                  </span>

                </td>

                <td>

                  {

                    food.status === "Available" && (

                      <button

                        className="accept"

                        onClick={() => acceptFood(food._id)}

                      >

                        Accept

                      </button>

                    )

                  }

                  <button

                    className="delete"

                    onClick={() => deleteFood(food._id)}

                  >

                    Delete

                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>

  );

}

export default FoodTable;