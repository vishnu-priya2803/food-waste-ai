import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";
import FoodCard from "../../components/FoodCard/FoodCard";

function AssignedFood() {

    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getAssignedFoods();

    }, []);

    const getAssignedFoods = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(

                "http://localhost:5000/api/volunteer/assigned",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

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

    if (loading) return <Loader />;

    return (

        <>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>🍱 Assigned Food</h1>

                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "20px",
                        justifyContent: "center"
                    }}
                >

                    {foods.length > 0 ? (

                        foods.map(food => (

                            <FoodCard
                                key={food._id}
                                food={food}
                                refreshFoods={getAssignedFoods}
                            />

                        ))

                    ) : (

                        <h2>No Assigned Food</h2>

                    )}

                </div>

            </div>

            <Footer />

        </>

    );

}

export default AssignedFood;