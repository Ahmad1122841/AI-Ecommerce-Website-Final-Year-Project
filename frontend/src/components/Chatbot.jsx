import React, { useState, useRef, useEffect } from "react";

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Hi! I am the Wearwell AI Assistant. How can I help you today?",
    },
  ]);

  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();

    const updatedChat = [
      ...chat,
      { sender: "user", text: userMessage },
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

  const styles = {
    container: {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      zIndex: 1000,
      fontFamily: "Arial, sans-serif",
    },

    chatBox: {
      width: "480px",
      height: "560px",
      backgroundColor: "#fff",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
      display: "flex",
      flexDirection: "column",
      marginBottom: "15px",
      border: "1px solid #e5e7eb",
    },

    header: {
      backgroundColor: "#0f172a",
      color: "#fff",
      padding: "16px 18px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },

    headerLeft: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },

    statusDot: {
      width: "10px",
      height: "10px",
      borderRadius: "50%",
      backgroundColor: "#22c55e",
    },

    titleContainer: {
      display: "flex",
      flexDirection: "column",
    },

    title: {
      fontSize: "14px",
      fontWeight: "bold",
    },

    subtitle: {
      fontSize: "11px",
      color: "#94a3b8",
    },

    closeBtn: {
      cursor: "pointer",
      fontSize: "22px",
      color: "#cbd5e1",
      border: "none",
      background: "transparent",
    },

    messages: {
      flex: 1,
      overflowY: "auto",
      backgroundColor: "#f8fafc",
      padding: "15px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },

    userWrapper: {
      display: "flex",
      justifyContent: "flex-end",
    },

    botWrapper: {
      display: "flex",
      justifyContent: "flex-start",
    },

    userMessage: {
      backgroundColor: "#0f172a",
      color: "#fff",
      padding: "12px 15px",
      borderRadius: "18px 18px 4px 18px",
      maxWidth: "80%",
      fontSize: "14px",
      lineHeight: "1.5",
      wordBreak: "break-word",
    },

    botMessage: {
      backgroundColor: "#fff",
      color: "#1e293b",
      padding: "12px 15px",
      borderRadius: "18px 18px 18px 4px",
      maxWidth: "80%",
      fontSize: "14px",
      lineHeight: "1.5",
      wordBreak: "break-word",
      border: "1px solid #e2e8f0",
    },

    inputArea: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "12px",
      borderTop: "1px solid #e5e7eb",
      backgroundColor: "#fff",
    },

    input: {
      flex: 1,
      padding: "12px 14px",
      borderRadius: "12px",
      border: "1px solid #d1d5db",
      outline: "none",
      fontSize: "14px",
    },

    sendBtn: {
      backgroundColor: "#0f172a",
      color: "#fff",
      border: "none",
      borderRadius: "12px",
      padding: "12px 16px",
      cursor: "pointer",
      fontWeight: "bold",
    },

    chatIcon: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      backgroundColor: "#0f172a",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: "26px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    },

    typing: {
      backgroundColor: "#fff",
      border: "1px solid #e2e8f0",
      padding: "12px 15px",
      borderRadius: "18px 18px 18px 4px",
      width: "60px",
      display: "flex",
      gap: "5px",
    },

    dot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "#94a3b8",
      animation: "bounce 1s infinite",
    },
  };

  return (
    <>
      <style>
        {`
          @keyframes bounce {
            0%,80%,100% {
              transform: scale(0);
            }
            40% {
              transform: scale(1);
            }
          }
        `}
      </style>

      <div style={styles.container}>
        {isOpen && (
          <div style={styles.chatBox}>
            {/* Header */}
            <div style={styles.header}>
              <div style={styles.headerLeft}>
                <div style={styles.statusDot}></div>

                <div style={styles.titleContainer}>
                  <span style={styles.title}>
                    Wearwell Support
                  </span>
                  <span style={styles.subtitle}>
                    AI Assistant • Online
                  </span>
                </div>
              </div>

              <button
                style={styles.closeBtn}
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div style={styles.messages}>
              {chat.map((msg, index) => (
                <div
                  key={index}
                  style={
                    msg.sender === "user"
                      ? styles.userWrapper
                      : styles.botWrapper
                  }
                >
                  <div
                    style={
                      msg.sender === "user"
                        ? styles.userMessage
                        : styles.botMessage
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div style={styles.botWrapper}>
                  <div style={styles.typing}>
                    <span style={styles.dot}></span>
                    <span
                      style={{
                        ...styles.dot,
                        animationDelay: "0.2s",
                      }}
                    ></span>
                    <span
                      style={{
                        ...styles.dot,
                        animationDelay: "0.4s",
                      }}
                    ></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef}></div>
            </div>

            {/* Input */}
            <div style={styles.inputArea}>
              <input
                type="text"
                value={message}
                placeholder="Ask about products, sizes, shipping..."
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && sendMessage()
                }
                disabled={isLoading}
                style={styles.input}
              />

              <button
                onClick={sendMessage}
                disabled={isLoading}
                style={{
                  ...styles.sendBtn,
                  opacity: isLoading ? 0.7 : 1,
                }}
              >
                Send
              </button>
            </div>
          </div>
        )}

        {/* Floating Button */}
        <div
          style={styles.chatIcon}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "💬"}
        </div>
      </div>
    </>
  );
};

export default Chatbot;