import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import FoodCard from "../../components/FoodCard/FoodCard";
import FoodTable from "../../components/FoodTable/FoodTable";
import Loader from "../../components/Loader/Loader";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function Food() {

    const [foods, setFoods] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getFoods();

    }, []);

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

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return <Loader />;

    }

    return (

        <>

            <Navbar />

            <div className="admin-container">

                <Sidebar />

                <div className="admin-content">

                    <h1>🍱 Food Management</h1>

                    <p>

                        Manage all donated food items.

                    </p>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "20px"
                        }}
                    >

                        <button
                            className="admin-btn"
                            onClick={getFoods}
                        >

                            🔄 Refresh

                        </button>

                        <button
                            className="admin-btn"
                        >

                            ➕ Add Food

                        </button>

                    </div>

                    <FoodTable />

                    <br />

                    <h2>Food Cards</h2>

                    <div className="food-grid">

                        {

                            foods.map((food) => (

                                <FoodCard

                                    key={food._id}

                                    food={food}

                                    refreshFoods={getFoods}

                                />

                            ))

                        }

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Food;