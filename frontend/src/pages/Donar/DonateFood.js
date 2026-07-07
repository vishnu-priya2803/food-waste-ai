import React, { useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function DonateFood() {

    const [food, setFood] = useState({

        foodName: "",

        quantity: "",

        foodType: "Veg",

        location: "",

        expiry: "",

        donorName: "",

        description: ""

    });

    const handleChange = (e) => {

        setFood({

            ...food,

            [e.target.name]: e.target.value

        });

    };

    const submitFood = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await axios.post(

                "http://localhost:5000/api/food",

                food,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Food Donated Successfully!");

            setFood({

                foodName: "",

                quantity: "",

                foodType: "Veg",

                location: "",

                expiry: "",

                donorName: "",

                description: ""

            });

        }

        catch (error) {

            console.log(error);

            alert("Failed to donate food.");

        }

    };

    return (

        <>

            <Navbar />

            <div className="form-container">

                <h2>🍱 Donate Food</h2>

                <form onSubmit={submitFood}>

                    <input
                        type="text"
                        name="foodName"
                        placeholder="Food Name"
                        value={food.foodName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="quantity"
                        placeholder="Quantity"
                        value={food.quantity}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="foodType"
                        value={food.foodType}
                        onChange={handleChange}
                    >

                        <option>Veg</option>

                        <option>Non-Veg</option>

                    </select>

                    <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        value={food.location}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="expiry"
                        placeholder="Expiry Time"
                        value={food.expiry}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="donorName"
                        placeholder="Donor Name"
                        value={food.donorName}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={food.description}
                        onChange={handleChange}
                    ></textarea>

                    <button type="submit">

                        Donate Food

                    </button>

                </form>

            </div>

            <Footer />

        </>

    );

}

export default DonateFood;