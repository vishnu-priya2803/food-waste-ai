import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import ChatBot from "../../components/ChatBot/ChatBot";
import Footer from "../../components/Footer/Footer";

import "./Admin.css";

function Chatbot() {

    return (

        <>

            <Navbar />

            <div className="admin-container">

                <Sidebar />

                <div className="admin-content">

                    <h1>🤖 AI Chatbot Dashboard</h1>

                    <p>

                        Welcome to the AI Assistant.

                        You can ask questions related to:

                    </p>

                    <div className="chat-info">

                        <ul>

                            <li>🍱 Food Donations</li>

                            <li>🏢 NGOs</li>

                            <li>🚴 Volunteers</li>

                            <li>👤 Users</li>

                            <li>📍 Food Tracking</li>

                            <li>📊 Reports</li>

                            <li>🤖 AI Recommendations</li>

                        </ul>

                    </div>

                    <div className="chat-box">

                        <ChatBot />

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Chatbot;