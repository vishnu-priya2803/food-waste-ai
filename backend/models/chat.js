import React, { useState } from "react";
import axios from "axios";

function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "👋 Hello! Welcome to the AI Food Waste Redistribution System. How can I help you?"
    }
  ]);

  const sendMessage = async () => {
    if (message.trim() === "") return;

    // Add user message
    const updatedChat = [
      ...chat,
      {
        sender: "user",
        text: message,
      },
    ];

    setChat(updatedChat);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/chatbot",
        {
          message: message,
        }
      );

      setChat([
        ...updatedChat,
        {
          sender: "bot",
          text: response.data.reply,
        },
      ]);

    } catch (error) {

      setChat([
        ...updatedChat,
        {
          sender: "bot",
          text: "❌ Unable to connect to server.",
        },
      ]);

    }

    setMessage("");
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "30px auto",
        background: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#2E7D32",
          color: "white",
          padding: "15px",
          fontSize: "22px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        🤖 AI Chatbot
      </div>

      <div
        style={{
          height: "450px",
          overflowY: "auto",
          padding: "20px",
          background: "#f5f5f5",
        }}
      >
        {chat.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: "15px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "10px 15px",
                borderRadius: "15px",
                background:
                  msg.sender === "user" ? "#2E7D32" : "#e0e0e0",
                color: msg.sender === "user" ? "#fff" : "#000",
                maxWidth: "70%",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          padding: "15px",
          background: "#fff",
        }}
      >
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
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "5px",
            border: "1px solid gray",
            fontSize: "16px",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "10px",
            padding: "12px 20px",
            background: "#2E7D32",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;