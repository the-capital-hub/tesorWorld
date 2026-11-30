
import { useState, useRef, useEffect } from "react";
import {
  FiX,
  FiSend,
  FiMessageCircle,
  FiMinus,
  FiArrowUpRight,
  FiShoppingBag,
  
} from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import "./AIAssistant.css";
import { GiSparkles } from "react-icons/gi";

const suggestions = [
  "Show me home décor ideas",
  "Help me find a beautiful sofa",
  "Explore brass collections",
  "Suggest gifts for my home",
];

const getDemoReply = (message) => {
  const query = message.toLowerCase();

  if (query.includes("sofa") || query.includes("furniture")) {
    return "I'd love to help you explore our furniture collection! You can browse elegant sofas, statement furniture and beautiful pieces for your living space.";
  }

  if (query.includes("brass")) {
    return "Our brass décor collection is a wonderful way to add timeless elegance to your home. Explore our brass décor range to discover beautiful pieces.";
  }

  if (query.includes("mandir") || query.includes("temple")) {
    return "A beautiful home mandir can create a peaceful corner in your home. Explore our mandir collection for elegant designs.";
  }

  if (query.includes("gift")) {
    return "Looking for a thoughtful gift? Explore our home décor collections and gift cards for elegant gifting ideas.";
  }

  if (query.includes("decor") || query.includes("decoration")) {
    return "Let's make your space beautiful! Explore our home décor, wall décor, paintings and lifestyle collections.";
  }

  return "Thank you for reaching out to Tesor World! I can help you explore home décor, furniture, mandirs, brass collections and more. What are you looking for today?";
};

function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Welcome to Tesor World! ✨ I'm your personal shopping assistant. Let me help you discover beautiful pieces for your home.",
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  const sendMessage = (text = message) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmedMessage,
    };

    const aiMessage = {
      id: Date.now() + 1,
      sender: "ai",
      text: getDemoReply(trimmedMessage),
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      aiMessage,
    ]);

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="tw-ai-assistant">

      {/* Floating Button */}
      {!isOpen && (
        <button
          className="tw-ai-floating-btn"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          aria-label="Open Tesor AI Assistant"
        >
          <span className="tw-ai-pulse"></span>
          <GiSparkles />
          <span className="tw-ai-tooltip">
            Ask Tesor AI
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <section
          className={`tw-ai-window ${
            isMinimized ? "tw-ai-minimized" : ""
          }`}
          aria-label="Tesor AI Shopping Assistant"
        >

          {/* Header */}
          <div className="tw-ai-header">

            <div className="tw-ai-header-info">
              <div className="tw-ai-avatar">
                <RiRobot2Line />
                <span className="tw-ai-online"></span>
              </div>

              <div>
                <h3>TESOR AI ASSISTANT</h3>
                <p>
                  <span></span>
                  Your personal shopping companion
                </p>
              </div>
            </div>

            <div className="tw-ai-header-actions">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label="Minimize chat"
              >
                <FiMinus />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <FiX />
              </button>
            </div>

          </div>

          {!isMinimized && (
            <>
              {/* Chat Body */}
              <div className="tw-ai-body">

                <div className="tw-ai-date">
                  <span>YOUR TESOR EXPERIENCE</span>
                </div>

                {messages.map((item) => (
                  <div
                    key={item.id}
                    className={`tw-ai-message-row ${
                      item.sender === "user"
                        ? "user-row"
                        : "ai-row"
                    }`}
                  >
                    {item.sender === "ai" && (
                      <div className="tw-ai-small-avatar">
                        <GiSparkles />
                      </div>
                    )}

                    <div
                      className={`tw-ai-message ${
                        item.sender === "user"
                          ? "user-message"
                          : "bot-message"
                      }`}
                    >
                      {item.text}
                    </div>
                  </div>
                ))}

                {messages.length === 1 && (
                  <div className="tw-ai-suggestions">
                    <p>HOW CAN I HELP YOU?</p>

                    {suggestions.map((item) => (
                      <button
                        key={item}
                        onClick={() => sendMessage(item)}
                      >
                        {item}
                        <FiArrowUpRight />
                      </button>
                    ))}
                  </div>
                )}

                <div ref={chatEndRef} />

              </div>

              {/* Input Area */}
              <div className="tw-ai-footer">

                <div className="tw-ai-input-box">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything..."
                    aria-label="Type your message"
                  />

                  <button
                    onClick={() => sendMessage()}
                    disabled={!message.trim()}
                    aria-label="Send message"
                  >
                    <FiSend />
                  </button>
                </div>

                <div className="tw-ai-footer-note">
                  <FiShoppingBag />
                  <span>Discover beautiful living with Tesor</span>
                </div>

                <p className="tw-ai-demo-note">
                  Demo assistant. Responses are predefined.
                </p>

              </div>
            </>
          )}

        </section>
      )}

    </div>
  );
}

export default AIAssistant;
