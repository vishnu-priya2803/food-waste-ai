import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import FoodMap from "../../components/Map/FoodMap";
import ChatBot from "../../components/ChatBot/ChatBot";
import Footer from "../../components/Footer/Footer";

function NGODashboard() {

    return (

        <>
            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>🏢 NGO Dashboard</h1>

                <DashboardCards />

                <br />

                <h2>Food Tracking</h2>

                <FoodMap />

                <br />

                <ChatBot />

            </div>

            <Footer />

        </>

    );

}

export default NGODashboard;