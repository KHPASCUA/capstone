import React, { useContext, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import { HotelContext } from "../context/HotelContext";
import { InventoryContext } from "../context/InventoryContext";
import { VeterinaryContext } from "../context/VeterinaryContext";
import "./FloatingChatbot.css";

const initialMessages = [
  {
    id: 1,
    sender: "bot",
    text: "Hello! I'm the Pawesome assistant. Ask me about appointments, hotel stays, products, clinic hours, or bookings.",
  },
];

const hiddenPaths = new Set(["/", "/login", "/register"]);

const createBotReply = (message, context) => {
  const text = message.toLowerCase();
  const {
    currentUser,
    appointmentCount,
    hotelCount,
    productCount,
    lowStockCount,
  } = context;

  if (text.includes("hello") || text.includes("hi")) {
    return `Hello${currentUser?.name ? `, ${currentUser.name}` : ""}! How can I help you today?`;
  }

  if (text.includes("hour") || text.includes("open") || text.includes("close")) {
    return "Clinic hours are currently set for daily assistance. You can also contact reception for exact operating hours and holiday schedules.";
  }

  if (text.includes("appointment") || text.includes("vet")) {
    return `You can schedule veterinary appointments from the dashboard. Right now the system is tracking ${appointmentCount} appointment record(s).`;
  }

  if (text.includes("hotel") || text.includes("boarding") || text.includes("reservation")) {
    return `Pet hotel reservations are available in the system, and there are currently ${hotelCount} reservation record(s) being tracked.`;
  }

  if (text.includes("product") || text.includes("inventory") || text.includes("buy")) {
    return `The product catalog currently has ${productCount} item(s). ${lowStockCount ? `${lowStockCount} item(s) are low on stock.` : "Stock levels currently look healthy."}`;
  }

  if (text.includes("price") || text.includes("rate")) {
    return "You can check product prices in Buy Products, grooming prices in Grooming Booking, and hotel rates in the booking screens.";
  }

  if (text.includes("book") || text.includes("booking")) {
    return "You can book veterinary appointments, hotel stays, and other services directly through the dashboard modules.";
  }

  if (text.includes("contact") || text.includes("phone")) {
    return "For direct assistance, please contact reception through your clinic contact channels while using the management system for bookings and records.";
  }

  return "I can help with appointments, hotel reservations, products, booking guidance, and basic clinic questions. Try asking about appointments, hotel stays, products, or rates.";
};

function FloatingChatbot() {
  const location = useLocation();
  const { currentUser } = useContext(LoginContext);
  const { hotelBookings = [] } = useContext(HotelContext);
  const { inventory = [] } = useContext(InventoryContext);
  const veterinary = useContext(VeterinaryContext);
  const appointments = veterinary?.appointments || [];

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const assistantContext = useMemo(
    () => ({
      currentUser,
      appointmentCount: appointments.length,
      hotelCount: hotelBookings.length,
      productCount: inventory.length,
      lowStockCount: inventory.filter((item) => item.stock > 0 && item.stock < item.minStock).length,
    }),
    [currentUser, appointments.length, hotelBookings.length, inventory]
  );

  if (hiddenPaths.has(location.pathname)) {
    return null;
  }

  const handleSend = () => {
    const trimmed = input.trim();

    if (!trimmed) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
    };

    const botMessage = {
      id: Date.now() + 1,
      sender: "bot",
      text: createBotReply(trimmed, assistantContext),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
    setIsOpen(true);
  };

  return (
    <div className={`floating-chatbot ${isOpen ? "open" : ""}`}>
      {isOpen ? (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <div>
              <strong>Pawesome Assistant</strong>
              <p>Quick help for bookings and inquiries</p>
            </div>
            <button type="button" className="chatbot-close" onClick={() => setIsOpen(false)}>
              x
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message) => (
              <div key={message.id} className={`chatbot-bubble ${message.sender}`}>
                {message.text}
              </div>
            ))}
          </div>

          <div className="chatbot-quick-actions">
            {["Clinic hours", "Book appointment", "Hotel reservation", "Product prices"].map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => {
                  setInput(prompt);
                  setTimeout(handleSend, 0);
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="chatbot-input-row">
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSend();
                }
              }}
            />
            <button type="button" onClick={handleSend}>Send</button>
          </div>
        </div>
      ) : null}

      <button type="button" className="chatbot-toggle" onClick={() => setIsOpen((prev) => !prev)}>
        Chat
      </button>
    </div>
  );
}

export default FloatingChatbot;
