import React, { useState } from "react";
import axios from "axios";
import "./ChatBot.css";

function ChatBot() {

    const [open, setOpen] = useState(false);

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "👋 Hello! Welcome to AI Food Waste Redistribution. How can I help you today?"
        }
    ]);

    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {

        if (message.trim() === "") return;

        const userMessage = {
            sender: "user",
            text: message
        };

        setMessages((prev) => [...prev, userMessage]);

        setLoading(true);

        try {

            const response = await axios.post(
                "http://localhost:5000/api/chatbot",
                {
                    message: message
                }
            );

            const botMessage = {
                sender: "bot",
                text: response.data.reply
            };

            setMessages((prev) => [...prev, botMessage]);

        } catch (error) {

            setMessages((prev) => [
                ...prev,
                {
                    sender: "bot",
                    text: "❌ Unable to connect to server."
                }
            ]);

        }

        setMessage("");

        setLoading(false);

    };

    return (

        <>

            {!open && (

                <button
                    className="chat-toggle"
                    onClick={() => setOpen(true)}
                >

                    💬

                </button>

            )}

            {open && (

                <div className="chatbot-container">

                    <div className="chatbot-header">

                        <h2>AI Assistant</h2>

                        <p>Food Waste Redistribution</p>

                        <button
                            style={{
                                float: "right",
                                background: "transparent",
                                border: "none",
                                color: "white",
                                fontSize: "20px",
                                cursor: "pointer"
                            }}
                            onClick={() => setOpen(false)}
                        >

                            ✖

                        </button>

                    </div>

                    <div className="chatbot-body">

                        {messages.map((msg, index) => (

                            <div
                                key={index}
                                className={`message ${msg.sender}`}
                            >

                                <span>{msg.text}</span>

                            </div>

                        ))}

                        {loading && (

                            <div className="message bot">

                                <span>Typing...</span>

                            </div>

                        )}

                    </div>

                    <div className="chatbot-footer">

                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {

                                if (e.key === "Enter") {

                                    sendMessage();

                                }

                            }}
                        />

                        <button
                            onClick={sendMessage}
                        >

                            Send

                        </button>

                    </div>

                </div>

            )}

        </>

    );

}

export default ChatBot;