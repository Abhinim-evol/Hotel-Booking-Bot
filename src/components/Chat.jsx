import { useState } from "react";
import "../styles/Chat.css";
import { FaPaperPlane, FaRobot } from "react-icons/fa";
import { sendMessage } from "../services/api";

function Chat() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Welcome to StayEase AI! How can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage }
    ]);

    setInput("");

    try {
      const reply = await sendMessage(userMessage);

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: reply }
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
    <div className="chat-container">
      <div className="chat-header">
        <div>
          <FaRobot className="bot-icon" />
          <span>StayEase Assistant</span>
        </div>

        <span className="status">🟢 Online</span>
      </div>

      <div className="chat-body">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "user-msg" : "bot-msg"}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-footer">
        <input
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />

        <button onClick={handleSend}>
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
}

export default Chat;