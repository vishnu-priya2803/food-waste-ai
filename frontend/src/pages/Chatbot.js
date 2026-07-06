import { useState } from "react";
import API from "../services/api";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    const response = await API.post("/chatbot", {
      message,
    });

    setReply(response.data.reply);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>AI Chatbot</h1>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={sendMessage}>
        Send
      </button>

      <h3>AI Reply</h3>

      <p>{reply}</p>
    </div>
  );
}

export default Chatbot;