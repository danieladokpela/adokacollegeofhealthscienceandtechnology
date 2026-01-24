import React, { useState, useRef } from "react";

const AIChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 100, y: 20 });
  const dragRef = useRef(null);
  const offset = useRef({ x: 0, y: 0 });

  const sendMessage = async () => {
    if (input.trim() === "") return;

    const userMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulated AI response
    const aiResponse = { text: `AI response to: "${input}"`, sender: "ai" };
    setTimeout(() => {
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  // --- Drag logic ---
  const handleMouseDown = (e) => {
    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e) => {
    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    });
  };

  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  return (
    <>
      {/* Floating chat icon */}
      {!isOpen && (
        <div
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: `${position.y}px`,
            right: `${position.x}px`,
            // backgroundColor: "#007bff",
             background: "linear-gradient(145deg, #436060,rgb(59, 99, 99), #1a1a1a)",
            color: "white",
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            cursor: "pointer",
            fontSize: "24px",
            zIndex: 1000,
          }}
          title="Open Chat"
        >
          💬
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          ref={dragRef}
          onMouseDown={handleMouseDown}
          style={{
            position: "fixed",
            bottom: `${position.y}px`,
            right: `${position.x}px`,
            width: "300px",
            height: "400px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              // backgroundColor: "#007bff",
               background: "linear-gradient(145deg, #436060,rgb(59, 99, 99), #1a1a1a)",
              color: "white",
              padding: "10px",
              cursor: "move",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: "bold",
            }}
          >
            AI Chatbot
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: "none",
                border: "none",
                color: "white",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div
            style={{
              flexGrow: 1,
              overflowY: "auto",
              padding: "10px",
              backgroundColor: "#f9f9f9",
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  backgroundColor:
                    msg.sender === "user" ? "#007bff" : "#e4e6eb",
                  color: msg.sender === "user" ? "white" : "black",
                  alignSelf:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                  margin: "5px 0",
                  padding: "8px 10px",
                  borderRadius: "10px",
                  maxWidth: "80%",
                  wordBreak: "break-word",
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div
            style={{
              display: "flex",
              padding: "10px",
              borderTop: "1px solid #eee",
              backgroundColor: "white",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your message..."
              style={{
                flexGrow: 1,
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                marginRight: "5px",
              }}
            />
            <button
              onClick={sendMessage}
              style={{
                padding: "8px 12px",
                // backgroundColor: "#007bff",
                 background: "linear-gradient(145deg, #436060,rgb(59, 99, 99), #1a1a1a)",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;
