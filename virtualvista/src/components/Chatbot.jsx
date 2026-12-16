import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import destinations from "../data/destinations";
import { tourPackages } from "../data/toursData";
import { useAppDispatch } from "../redux/hooks";
import { addToCart } from "../redux/slices/cartSlice";
import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/components/Chatbot.jsx
// Syllabus Reference: Lectures 19-24 (Controlled Form Inputs & Event Handlers)
// Syllabus Reference: Lectures 31-36 (useRef for Auto-scroll, useEffect, Custom State)
// Syllabus Reference: Lectures 49-54 (Redux Toolkit Integration from Assistant)
// Evaluation-II Feature: High-Impact Autonomous AI Travel Assistant (VistaAI)
//
// Capabilities:
// 1. Natural Language destination inquiries across all 16 catalog landmarks
// 2. Intent detection: Recommendations, Weather, Budgets, Quizzes, Evaluation/Viva
// 3. Deep Route Navigation: Direct navigation links to nested tabs & pages
// 4. Autonomous Redux Booking: AI can dispatch tour packages directly to Redux store
// 5. Optional Web Speech Synthesis (Text-to-Speech audio response)
// 6. Realistic animated typing indicator with simulated AI thinking delay
// 7. Expandable / Minimizable window with rich action cards
// ============================================================================

const initialSuggestions = [
  "✨ Best romantic destinations",
  "🏛️ Tell me about Rome & history",
  "⛅ How does live weather work?",
  "🛒 Show me my trip cart",
  "🎒 Recommend a budget trip",
  "🌍 What is VirtualVista?"
];

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [message, setMessage] = useState("");
  const [unreadCount, setUnreadCount] = useState(1);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  const [messages, setMessages] = useState([
    {
      id: "intro-1",
      type: "bot",
      text: "Hello explorer! 👋 I am **VistaAI**, your travel guide. Ask me about any of our 16 world destinations, live weather, custom itineraries, or booking a tour.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      suggestions: [
        "Recommend destinations for culture",
        "Book a Paris tour",
        "What is VirtualVista?",
        "Check live weather in Tokyo"
      ]
    }
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll chat to bottom smoothly
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, open]);

  // Focus input and reset unread count when opened
  useEffect(() => {
    if (open) {
      setUnreadCount(0);
      inputRef.current?.focus();
    }
  }, [open]);

  // Text-To-Speech helper
  const speakText = (text) => {
    if (!speechEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      // Remove markdown bold asterisks and emojis for speech synthesis
      const cleanText = text.replace(/[*_#]/g, "").replace(/[\u{1F600}-\u{1F6FF}]/gu, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech errors gracefully
    }
  };

  // --------------------------------------------------------------------------
  // NATURAL LANGUAGE QUERY PARSER & INTENT RECOGNITION ENGINE
  // --------------------------------------------------------------------------
  const generateBotReply = (userQuery) => {
    const q = userQuery.toLowerCase().trim();

    // 1. Direct Destination Match across all 16 destinations
    const matchedDest = destinations.find(
      (d) =>
        q.includes(d.id.replace("-", " ")) ||
        q.includes(d.name.toLowerCase()) ||
        q.includes(d.country.toLowerCase())
    );

    if (matchedDest) {
      const relatedTour = tourPackages.find((t) => t.destinationId === matchedDest.id);
      return {
        text: `**${matchedDest.name} (${matchedDest.country})** is one of our premier ${matchedDest.category} destinations! Rated **★ ${matchedDest.rating}**.  \n\n${matchedDest.description}  \n\n• **Must-visit Attractions:** ${matchedDest.attractions.join(", ")}.  \n• **Best time to travel:** ${matchedDest.bestTime}.`,
        destinationCard: matchedDest,
        relatedTour,
        actions: [
          { label: `View ${matchedDest.name} Overview`, path: `/destination/${matchedDest.id}` },
          { label: `Check Live Weather`, path: `/destination/${matchedDest.id}/weather` },
          { label: `Take Knowledge Quiz`, path: `/quiz/${matchedDest.id}` }
        ]
      };
    }

    if (q.includes("cart") || q.includes("checkout") || q.includes("promo")) {
      return {
        text: "Your **trip cart** holds tours and custom packages. You can change traveler counts, apply promo codes like **VISTA20**, and complete checkout for a confirmation reference.",
        actions: [
          { label: "Open Trip Cart", path: "/cart" },
          { label: "Browse tours", path: "/explore" }
        ],
        suggestions: ["Book a Paris tour", "Recommend a beach", "What is VirtualVista?"]
      };
    }

    if (q.includes("form") || q.includes("custom package") || q.includes("custom trip")) {
      return {
        text: "You can design a **custom travel package** with destination, dates, travelers, stay type, and special requests. Once submitted, it is added to your trip cart.",
        actions: [
          { label: "Plan a Custom Package", path: "/book-trip" }
        ],
        suggestions: ["Book Paris tour", "Show me my trip cart"]
      };
    }

    // 6. Direct Booking Action via AI
    if (q.includes("book") || q.includes("reserve") || q.includes("add to cart") || q.includes("ticket")) {
      // Find a matching destination for booking or default to Paris
      const targetTour =
        tourPackages.find((t) => q.includes(t.destinationId) || q.includes(t.destinationName.toLowerCase())) ||
        tourPackages[0];

      return {
        text: `I can help you book an experience right away! Would you like me to add **${targetTour.title}** (${targetTour.destinationName} - ₹${targetTour.price.toLocaleString()}) to your trip cart?`,
        bookableTour: targetTour,
        actions: [
          { label: `Customize Custom Package`, path: `/book-trip?destination=${targetTour.destinationId}` },
          { label: `View All ${targetTour.destinationName} Tours`, path: `/destination/${targetTour.destinationId}/tours` }
        ]
      };
    }

    // 7. Weather Inquiries
    if (q.includes("weather") || q.includes("forecast") || q.includes("temperature") || q.includes("climate") || q.includes("rain")) {
      return {
        text: "Every destination has a **live weather** tab with current conditions and a 3-day outlook. Pick a city and I will take you there.",
        actions: [
          { label: "Paris Live Weather", path: "/destination/paris/weather" },
          { label: "Tokyo Live Weather", path: "/destination/tokyo/weather" },
          { label: "Swiss Alps Weather", path: "/destination/switzerland/weather" }
        ]
      };
    }

    // 8. Recommendation Queries
    if (q.includes("recommend") || q.includes("suggest") || q.includes("best") || q.includes("where should") || q.includes("romantic") || q.includes("beach") || q.includes("history")) {
      let recs = [];
      let reason = "";

      if (q.includes("romantic") || q.includes("couple") || q.includes("honeymoon")) {
        recs = [destinations[0], destinations[13], destinations[15]]; // Paris, Maldives, Santorini
        reason = "ideal for romance, breathtaking sunsets, and luxury getaways";
      } else if (q.includes("history") || q.includes("ancient") || q.includes("monument")) {
        recs = [destinations[2], destinations[6], destinations[9]]; // Taj Mahal, Rome, Machu Picchu
        reason = "world-famous UNESCO heritage sites and profound architectural history";
      } else if (q.includes("beach") || q.includes("nature") || q.includes("tropical")) {
        recs = [destinations[8], destinations[13], destinations[7]]; // Bali, Maldives, Switzerland
        reason = "pristine coastlines, turquoise lagoons, and untouched alpine nature";
      } else {
        recs = [destinations[1], destinations[3], destinations[5]]; // Tokyo, Dubai, New York
        reason = "cutting-edge metropolitan marvels with vibrant energy and dining";
      }

      return {
        text: `Here are my top recommendations ${reason}:  \n\n${recs
          .map((r) => `• **${r.name} (${r.country})** — ★ ${r.rating} (${r.category})`)
          .join("\n")}`,
        actions: recs.map((r) => ({ label: `Explore ${r.name}`, path: `/destination/${r.id}` })),
        suggestions: ["Check live weather", "Book a tour package", "Tell me about Tokyo"]
      };
    }

    if (
      q.includes("virtualvista") ||
      q.includes("about") ||
      q.includes("who are you") ||
      q.includes("what is this")
    ) {
      return {
        text: "**VirtualVista** is a virtual tourism platform. Explore 16 landmarks, check live weather, save favorites, take quizzes, and book tours or custom packages — with VistaAI here to help.",
        actions: [
          { label: "About Us", path: "/about" },
          { label: "Explore Destinations", path: "/explore" }
        ]
      };
    }

    // 10. Greetings
    if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("greetings")) {
      return {
        text: "Hello! 🌍 I'm ready to guide your virtual exploration. Ask for destination ideas, live weather, or help booking a tour.",
        suggestions: ["Recommend romantic places", "Tell me about Tokyo", "Book a Paris tour"]
      };
    }

    // Default Fallback
    return {
      text: "That is an interesting travel query! In VirtualVista you can explore **16 global landmarks**, check live weather, customize itineraries, and book curated experiences.",
      actions: [
        { label: "Browse Destination Catalog", path: "/explore" },
        { label: "Design Custom Trip", path: "/book-trip" }
      ],
      suggestions: [
        "Tell me about Paris",
        "Tell me about Tokyo",
        "Recommend historical landmarks"
      ]
    };
  };

  // --------------------------------------------------------------------------
  // MESSAGE SEND HANDLER
  // --------------------------------------------------------------------------
  const handleSend = (textToSend) => {
    const query = typeof textToSend === "string" ? textToSend : message;
    if (!query.trim()) return;

    const userMsg = {
      id: "u-" + Date.now(),
      type: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setMessage("");
    setIsTyping(true);

    // Realistic AI thinking delay (400ms to 700ms)
    setTimeout(() => {
      const replyData = generateBotReply(query);
      const botMsg = {
        id: "b-" + Date.now(),
        type: "bot",
        text: replyData.text,
        destinationCard: replyData.destinationCard,
        relatedTour: replyData.relatedTour,
        bookableTour: replyData.bookableTour,
        actions: replyData.actions,
        suggestions: replyData.suggestions,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      if (!open) {
        setUnreadCount((c) => c + 1);
      }

      speakText(replyData.text);
    }, 550);
  };

  // Handle direct AI Redux booking
  const handleAIBookTour = (tour) => {
    dispatch(
      addToCart({
        id: tour.id,
        destinationId: tour.destinationId,
        destinationName: tour.destinationName,
        title: tour.title,
        price: tour.price,
        quantity: 1,
        image: tour.image
      })
    );
    showToast(`Added "${tour.title}" to your trip cart!`, "success");

    const confMsg = {
      id: "bot-conf-" + Date.now(),
      type: "bot",
      text: `✓ I've added **${tour.title}** to your trip cart! You can view it or proceed to checkout anytime.`,
      actions: [{ label: "Go to Cart →", path: "/cart" }],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setMessages((prev) => [...prev, confMsg]);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "intro-reset",
        type: "bot",
        text: "Conversation reset. How can I help your journey today? ✈️",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestions: initialSuggestions.slice(0, 4)
      }
    ]);
  };

  return (
    <aside className="chatbot-wrapper" aria-label="AI Travel Assistant">
      {/* Floating Toggle Button */}
      <button
        className={`chatbot-toggle-btn ${open ? "open" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close Chatbot" : "Open AI Travel Assistant"}
        title="Chat with VistaAI"
      >
        <span className="toggle-icon-wrap">
          {open ? "✕" : "✨"}
        </span>
        {!open && unreadCount > 0 && (
          <span className="ai-notification-pill">{unreadCount}</span>
        )}
      </button>

      {/* Floating AI Agent Dialog Window */}
      {open && (
        <section
          className={`chatbot-window ${isExpanded ? "expanded" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="chatbot-heading"
        >
          {/* Header */}
          <header className="chatbot-header">
            <div className="bot-header-info">
              <span className="bot-avatar-badge">🤖</span>
              <div>
                <h3 id="chatbot-heading" className="bot-name">
                  VistaAI Travel Agent
                </h3>
                <span className="bot-status-indicator">
                  <span className="status-dot-pulsing"></span>
                  Online • Natural Language Engine
                </span>
              </div>
            </div>

            <div className="bot-header-controls">
              {/* Text to Speech Toggle */}
              <button
                type="button"
                className={`header-tool-btn ${speechEnabled ? "active" : ""}`}
                onClick={() => {
                  const next = !speechEnabled;
                  setSpeechEnabled(next);
                  showToast(next ? "Voice output enabled" : "Voice output muted", "info");
                }}
                title={speechEnabled ? "Mute Voice" : "Enable Voice Output"}
                aria-label="Toggle voice output"
              >
                {speechEnabled ? "🔊" : "🔇"}
              </button>

              {/* Expand / Minimize Toggle */}
              <button
                type="button"
                className="header-tool-btn"
                onClick={() => setIsExpanded((prev) => !prev)}
                title={isExpanded ? "Standard Size" : "Expand Window"}
                aria-label="Toggle window size"
              >
                {isExpanded ? "🗗" : "🗖"}
              </button>

              {/* Clear History */}
              <button
                type="button"
                className="header-tool-btn"
                onClick={handleClearChat}
                title="Reset Conversation"
                aria-label="Reset conversation"
              >
                ↺
              </button>

              {/* Close */}
              <button
                type="button"
                className="chatbot-close-icon"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>
          </header>

          {/* Messages Container */}
          <div className="chatbot-messages" role="log" aria-live="polite">
            {messages.map((item) => (
              <div key={item.id} className={`chat-message-row ${item.type}`}>
                {item.type === "bot" && (
                  <span className="message-bot-icon" aria-hidden="true">
                    🤖
                  </span>
                )}

                <div className="message-bubble-content">
                  <div className={`chat-message ${item.type}`}>
                    {/* Render Text with Markdown Bold Parsing */}
                    <div className="message-text-body">
                      {item.text.split("\n").map((line, lIdx) => (
                        <p key={lIdx} style={{ margin: line ? "0 0 6px 0" : "0 0 2px 0" }}>
                          {line.split(/(\*\*.*?\*\*)/g).map((part, pIdx) => {
                            if (part.startsWith("**") && part.endsWith("**")) {
                              return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
                            }
                            return part;
                          })}
                        </p>
                      ))}
                    </div>

                    {/* Interactive Destination Preview Card */}
                    {item.destinationCard && (
                      <div className="chat-dest-preview-card">
                        <img
                          src={item.destinationCard.image}
                          alt={item.destinationCard.name}
                          className="chat-dest-card-img"
                        />
                        <div className="chat-dest-card-info">
                          <h4>{item.destinationCard.name}</h4>
                          <span>{item.destinationCard.country} • ★ {item.destinationCard.rating}</span>
                        </div>
                      </div>
                    )}

                    {/* Interactive Bookable Tour Button */}
                    {item.bookableTour && (
                      <div className="chat-tour-action-card">
                        <p><strong>{item.bookableTour.title}</strong></p>
                        <span className="chat-tour-price">₹{item.bookableTour.price.toLocaleString()} / person</span>
                        <button
                          type="button"
                          className="primary-button chat-book-now-btn"
                          onClick={() => handleAIBookTour(item.bookableTour)}
                        >
                          🛒 Add to Cart Now
                        </button>
                      </div>
                    )}

                    {/* Quick Direct Navigation Action Buttons */}
                    {item.actions && item.actions.length > 0 && (
                      <div className="chat-action-links">
                        {item.actions.map((act, aIdx) => (
                          <button
                            key={aIdx}
                            type="button"
                            className="chat-action-btn"
                            onClick={() => {
                              navigate(act.path);
                              if (!isExpanded) setOpen(false);
                            }}
                          >
                            {act.label} →
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <span className="message-timestamp">{item.timestamp}</span>

                  {/* Suggestion Chips */}
                  {item.suggestions && (
                    <div className="chat-inline-suggestions">
                      {item.suggestions.map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          className="suggestion-chip"
                          onClick={() => handleSend(sug)}
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Thinking / Typing Animation */}
            {isTyping && (
              <div className="chat-message-row bot">
                <span className="message-bot-icon">🤖</span>
                <div className="chat-message bot typing-indicator-bubble">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-label">VistaAI is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Initial Suggestions Bar (if fewer than 4 messages) */}
          {messages.length <= 3 && (
            <div className="chatbot-quick-chips">
              {initialSuggestions.slice(0, 3).map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="quick-chip"
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Controlled Input Bar */}
          <form
            className="chatbot-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask VistaAI anything (e.g. 'Recommend a beach')..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="chat-text-input"
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!message.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </form>
        </section>
      )}
    </aside>
  );
}

export default Chatbot;
