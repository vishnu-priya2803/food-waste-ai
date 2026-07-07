import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import FoodMap from "../../components/Map/FoodMap";
import Loader from "../../components/Loader/Loader";

import "./Tracking.css";

function Tracking() {

    const [foods, setFoods] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getTracking();

    }, []);

    const getTracking = async () => {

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

            <div className="tracking-container">

                <h1>

                    📍 Live Food Tracking

                </h1>

                <p>

                    Track donated food from donor to NGO.

                </p>

                <FoodMap />

                <div className="tracking-table">

                    <table>

                        <thead>

                            <tr>

                                <th>Food</th>

                                <th>Donor</th>

                                <th>NGO</th>

                                <th>Volunteer</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                foods.map((food) => (

                                    <tr key={food._id}>

                                        <td>{food.foodName}</td>

                                        <td>{food.donorName}</td>

                                        <td>{food.ngoName || "Not Assigned"}</td>

                                        <td>{food.volunteerName || "Not Assigned"}</td>

                                        <td>{food.status}</td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Tracking;