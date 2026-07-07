import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import ProfileCard from "../../components/ProfileCard/ProfileCard";
import FoodMap from "../../components/Map/FoodMap";
import ChatBot from "../../components/ChatBot/ChatBot";
import Footer from "../../components/Footer/Footer";

function VolunteerDashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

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

                <h1 style={{ color: "#2E7D32" }}>

                    🚴 Volunteer Dashboard

                </h1>

                <DashboardCards />

                <br />

                <ProfileCard user={user} />

                <br />

                <h2>📍 Delivery Tracking</h2>

                <FoodMap />

                <br />

                <ChatBot />

            </div>

            <Footer />

        </>

    );

}

export default VolunteerDashboard;