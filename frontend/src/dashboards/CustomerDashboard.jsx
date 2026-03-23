import React, { useState, useEffect, useContext } from "react";
import "./CustomerDashboard.css";
import "../styles/DashboardTheme.css";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";

// Import tab components
import UserInfoTab from "./customerTabs/UserInfoTab";
import BookHotelTab from "./customerTabs/BookHotelTab";
import VetAppointmentTab from "./customerTabs/VetAppointmentTab";
import MyPetsTab from "./customerTabs/MyPetsTab";
import BuyProductsTab from "./customerTabs/BuyProductsTab";
import ChatBotTab from "./customerTabs/ChatBotTab";

function CustomerDashboard() {
  const { currentUser, logout } = useContext(LoginContext);
  const [activeTab, setActiveTab] = useState("User Info");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // ✅ Logout function
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="customer-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Customer Portal</h2>
        <div className="header-actions">
          <span className="user-info">
            {currentUser?.name || "Customer User"} ({currentUser?.role || "Customer"})
          </span>
          <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <nav className="dashboard-nav">
            <ul>
              {["User Info", "Book Hotel", "Vet Appointment", "My Pets", "Buy Products", "Virtual Assistant"].map(tab => (
                <li
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="dashboard-content">
          {activeTab === "User Info" && <UserInfoTab />}
          {activeTab === "Book Hotel" && <BookHotelTab />}
          {activeTab === "Vet Appointment" && <VetAppointmentTab />}
          {activeTab === "My Pets" && <MyPetsTab />}
          {activeTab === "Buy Products" && <BuyProductsTab />}
          {activeTab === "Virtual Assistant" && <ChatBotTab />}
        </main>
      </div>
    </div>
  );
}

export default CustomerDashboard;
