import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";
import FoodCard from "../../components/FoodCard/FoodCard";

function DonationHistory() {

    const [foods, setFoods] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        getMyDonations();

    }, []);

    const getMyDonations = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(

                "http://localhost:5000/api/food/mydonations",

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

    if (loading) {

        return <Loader />;

    }

    return (

        <>

            <Navbar />

            <div
                style={{
                    padding: "30px",
                    minHeight: "100vh",
                    background: "#f5f5f5"
                }}
            >

                <h1
                    style={{
                        color: "#2E7D32",
                        marginBottom: "20px"
                    }}
                >

                    🍱 My Donation History

                </h1>

                {

                    foods.length === 0 ?

                    (

                        <div
                            style={{
                                textAlign: "center",
                                marginTop: "80px"
                            }}
                        >

                            <h2>No Donations Found</h2>

                            <p>

                                You haven't donated any food yet.

                            </p>

                        </div>

                    )

                    :

                    (

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: "20px"
                            }}
                        >

                            {

                                foods.map((food) => (

                                    <FoodCard

                                        key={food._id}

                                        food={food}

                                        refreshFoods={getMyDonations}

                                    />

                                ))

                            }

                        </div>

                    )

                }

            </div>

            <Footer />

        </>

    );

}

export default DonationHistory;