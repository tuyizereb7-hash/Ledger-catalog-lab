import { useState, useEffect } from "react";
// import { useState } from "react";

export function ChatBot() {


const [message, setMessage] = useState("");

const [messages, setMessages] = useState(() => {
  const saved = localStorage.getItem("bosco-chat");
  return saved ? JSON.parse(saved) : [];
});

const [isTyping, setIsTyping] = useState(false);



useEffect(() => {
  localStorage.setItem(
    "bosco-chat",
    JSON.stringify(messages)
  );
}, [messages]);


  async function sendMessage() {
    if (!message.trim()) return;

    const userMessage = message;

    // kugaragaza ikibazo cya user ako kanya
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setIsTyping(true);

    try {

      const response = await fetch("https://bosco-ai-server.onrender.com/chat", {
      // const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();
      setIsTyping(false);

      // console.log("FRONTEND RECEIVED:", data);
      console.log("FRONTEND RECEIVED FULL:", JSON.stringify(data));

      // kongeramo igisubizo cya AI
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.answer,
        },
      ]);

    } catch (error) {
      console.log("CHAT ERROR:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          // text: "Server error",
          text: "Sorry, I couldn't connect to the AI server. Try again.",
        },
      ]);
    }
  }

  return (
    <div className="chat-box">
    <h1>Marquee</h1>
      <h2>🤖 🔥 Bosco AI Assistant</h2>


      <div className="chat-answer">
        {messages.map((msg, index) => (
          <div key={index} className={msg.role}>
            <b>
              {msg.role === "user" ? "You: " : "AI: "}
            </b>
            {msg.text}
          </div>
        ))}


        {isTyping && (
  <div className="ai">
    <b>AI: </b>
    typing...


  </div>
)}
      </div>

      <div className="chat-input-container">
       

<textarea
  className="chat-input"
  placeholder="Ngufashe iki?..."
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }}
/>


        <button className="chat-send-btn" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}