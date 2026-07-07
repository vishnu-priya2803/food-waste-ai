import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import DashboardCards from "../../components/DashboardCards/DashboardCards";
import FoodTable from "../../components/FoodTable/FoodTable";
import FoodMap from "../../components/Map/FoodMap";
import ChatBot from "../../components/ChatBot/ChatBot";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function Dashboard() {

    return (

        <>

            <Navbar />

            <div className="admin-container">

                <Sidebar />

                <div className="admin-content">

                    <h1>

                        🍱 Admin Dashboard

                    </h1>

                    <p>

                        Welcome to the AI Food Waste Redistribution System.

                    </p>

                    {/* Dashboard Cards */}

                    <DashboardCards />

                    <br />

                    {/* Food Donation Table */}

                    <div className="dashboard-section">

                        <h2>

                            🍱 Food Donations

                        </h2>

                        <FoodTable />

                    </div>

                    <br />

                    {/* Google Map */}

                    <div className="dashboard-section">

                        <h2>

                            📍 Food Tracking

                        </h2>

                        <FoodMap />

                    </div>

                    <br />

                    {/* Chatbot */}

                    <div className="dashboard-section">

                        <h2>

                            🤖 AI Assistant

                        </h2>

                        <ChatBot />

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Dashboard;