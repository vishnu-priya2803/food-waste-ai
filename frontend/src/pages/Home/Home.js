import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import FoodCard from "../../components/FoodCard/FoodCard";
import ChatBot from "../../components/ChatBot/ChatBot";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";

function Home() {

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

            <Hero />

            <div
                style={{
                    padding: "40px"
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        color: "#2E7D32"
                    }}
                >

                    AI Food Waste Redistribution System

                </h1>

                <p
                    style={{
                        textAlign: "center",
                        marginTop: "15px",
                        color: "#555"
                    }}
                >

                    Connecting Donors, NGOs, Volunteers and People
                    through Artificial Intelligence.

                </p>

                <br />

                <DashboardCards />

                <br />
                <br />

                <h2
                    style={{
                        color: "#2E7D32"
                    }}
                >

                    Latest Food Donations

                </h2>

                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "20px",
                        marginTop: "20px"
                    }}
                >

                    {

                        foods.slice(0,6).map((food) => (

                            <FoodCard

                                key={food._id}

                                food={food}

                                refreshFoods={getFoods}

                            />

                        ))

                    }

                </div>

                <br />
                <br />

                <div
                    style={{
                        background: "#ffffff",
                        padding: "30px",
                        borderRadius: "10px",
                        boxShadow: "0 5px 15px rgba(0,0,0,.1)"
                    }}
                >

                    <h2
                        style={{
                            color: "#2E7D32"
                        }}
                    >

                        How It Works

                    </h2>

                    <br />

                    <h3>1️⃣ Donor Donates Food</h3>

                    <p>

                        Restaurants, Hotels and Individuals donate
                        surplus food through the platform.

                    </p>

                    <br />

                    <h3>2️⃣ AI Selects Nearest NGO</h3>

                    <p>

                        Artificial Intelligence recommends the nearest
                        NGO based on distance and food requirements.

                    </p>

                    <br />

                    <h3>3️⃣ Volunteer Assigned</h3>

                    <p>

                        The nearest available volunteer receives the
                        pickup request.

                    </p>

                    <br />

                    <h3>4️⃣ Food Delivered</h3>

                    <p>

                        Food reaches the NGO or people in need with
                        live tracking.

                    </p>

                </div>

                <br />
                <br />

                <div
                    style={{
                        background: "#E8F5E9",
                        padding: "30px",
                        borderRadius: "10px",
                        textAlign: "center"
                    }}
                >

                    <h2>

                        Our Mission

                    </h2>

                    <p>

                        Reduce food waste and eliminate hunger by
                        connecting donors, NGOs and volunteers
                        using Artificial Intelligence.

                    </p>

                </div>

            </div>

            <ChatBot />

            <Footer />

        </>

    );

}

export default Home;