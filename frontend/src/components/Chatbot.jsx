import React, { useEffect, useRef, useState } from "react";
import "./Chatbot.css";

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Hi! I’m the WearWell AI Assistant. How can I help you today?",
    },
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();

    const updatedChat = [
      ...chat,
      {
        sender: "user",
        text: userMessage,
      },
    ];

    setChat(updatedChat);
    setMessage("");
    setIsLoading(true);

    try {
      const res = await fetch(
        "http://localhost:4000/api/chatbot/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      setChat([
        ...updatedChat,
        {
          sender: "bot",
          text:
            data?.output?.content ||
            "Sorry, I couldn't understand that.",
        },
      ]);
    } catch (error) {
      console.error(error);

      setChat([
        ...updatedChat,
        {
          sender: "bot",
          text:
            "Unable to connect to the server. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chat, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
    }
  }, [isOpen]);

  return (
    <>
      <div className="chatbot-container">

        {/* CHAT WINDOW */}
        {isOpen && (
          <div className="chatbot-window">

            {/* HEADER */}
            <div className="chatbot-header">

              <div className="chatbot-header-left">

                <div className="bot-avatar">
                  <span>W</span>
                  <div className="online-indicator"></div>
                </div>

                <div className="chatbot-header-info">
                  <h3>WearWell Assistant</h3>
                  <span>
                    <span className="online-dot"></span>
                    Online
                  </span>
                </div>

              </div>

              <button
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                ×
              </button>

            </div>

            {/* MESSAGES */}
            <div className="chatbot-messages">

              <div className="welcome-text">
                <span>👋</span>
                <div>
                  <strong>Welcome to WearWell</strong>
                  <p>
                    Ask me about products, sizes, prices,
                    shipping or returns.
                  </p>
                </div>
              </div>

              {chat.map((msg, index) => (
                <div
                  key={index}
                  className={
                    msg.sender === "user"
                      ? "message-row user-row"
                      : "message-row bot-row"
                  }
                >

                  {msg.sender === "bot" && (
                    <div className="small-bot-avatar">
                      W
                    </div>
                  )}

                  <div
                    className={
                      msg.sender === "user"
                        ? "message user-message"
                        : "message bot-message"
                    }
                  >
                    {msg.text}
                  </div>

                </div>
              ))}

              {/* TYPING */}
              {isLoading && (
                <div className="message-row bot-row">

                  <div className="small-bot-avatar">
                    W
                  </div>

                  <div className="typing-message">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>
              )}

              <div ref={messagesEndRef}></div>
            </div>

            {/* QUICK QUESTIONS */}
            {!isLoading && chat.length === 1 && (
              <div className="quick-questions">

                <button
                  onClick={() =>
                    setMessage("What products do you have?")
                  }
                >
                  👕 Products
                </button>

                <button
                  onClick={() =>
                    setMessage("What sizes are available?")
                  }
                >
                  📏 Sizes
                </button>

                <button
                  onClick={() =>
                    setMessage("What is your shipping policy?")
                  }
                >
                  🚚 Shipping
                </button>

              </div>
            )}

            {/* INPUT */}
            <div className="chatbot-input-area">

              <div className="chatbot-input-wrapper">

                <input
                  ref={inputRef}
                  type="text"
                  value={message}
                  placeholder="Ask about products, sizes..."
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      sendMessage();
                    }
                  }}
                  disabled={isLoading}
                />

                {message && (
                  <button
                    className="clear-input"
                    onClick={() => setMessage("")}
                  >
                    ×
                  </button>
                )}

              </div>

              <button
                className="send-button"
                onClick={sendMessage}
                disabled={isLoading || !message.trim()}
                aria-label="Send message"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M22 2L11 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 2L15 22L11 13L2 9L22 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

            </div>

            <div className="chatbot-footer">
              Powered by WearWell AI
            </div>

          </div>
        )}

        {/* FLOATING BUTTON */}
        <button
          className={`chatbot-toggle ${
            isOpen ? "chatbot-toggle-open" : ""
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open chatbot"
        >
          {isOpen ? (
            <span className="close-icon">×</span>
          ) : (
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M20 11.5C20 16.194 16.194 20 11.5 20C10.176 20 8.926 19.698 7.81 19.16L4 20L4.84 16.19C4.302 15.074 4 13.824 4 12.5C4 7.806 7.806 4 12.5 4C17.194 4 20 6.806 20 11.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

      </div>
    </>
  );
};

export default Chatbot;