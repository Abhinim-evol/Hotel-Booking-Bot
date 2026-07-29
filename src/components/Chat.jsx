import { useState } from "react";
import { sendMessage } from "../services/api";

function Chat() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Welcome! How can I help you book a hotel today?"
    }
  ]);

  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    // Add user's message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage
      }
    ]);

    setInput("");

    try {
      // Send message to Lex
      const botReply = await sendMessage(userMessage);

      // Add bot's reply
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botReply
        }
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "❌ Unable to connect to the chatbot."
        }
      ]);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>🏨 Hotel Booking Chatbot</h2>

      <div
        style={{
          border: "1px solid gray",
          height: "400px",
          overflowY: "scroll",
          padding: "15px",
          marginBottom: "20px"
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              margin: "10px"
            }}
          >
            <b>{msg.sender === "user" ? "You" : "Bot"}:</b> {msg.text}
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          }
        }}
        style={{ width: "70%", padding: "10px" }}
      />

      <button
        onClick={handleSend}
        style={{ padding: "10px 20px", marginLeft: "10px" }}
      >
        Send
      </button>
    </div>
  );
}

export default Chat;