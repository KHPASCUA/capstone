import React, { useState, useEffect, useContext } from "react";
import "./ReceptionistDashboard.css";
import "../styles/DashboardTheme.css";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";

// Import the three receptionist components
import HotelBooking from "../components/receptionist/HotelBooking";
import GroomingBooking from "../components/receptionist/GroomingBooking";
import CustomerProfile from "../components/receptionist/CustomerProfile"; // ✅ updated
import ReceptionistReport from "../components/receptionist/ReceptionistReport";

function ReceptionistDashboard() {
  const { currentUser, logout } = useContext(LoginContext);
  const [activeTab, setActiveTab] = useState("Hotel Booking");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="receptionist-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Receptionist Dashboard</h2>
        <div className="header-actions">
          <span className="user-info">
            {currentUser?.name || "Receptionist User"} (
            {currentUser?.role || "Receptionist"})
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
              {["Hotel Booking", "Grooming Booking", "Customer Profiles", "Service Reports"].map(tab => (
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
          {activeTab === "Hotel Booking" && (
            <section className="dashboard-section">
              <HotelBooking />
            </section>
          )}

          {activeTab === "Grooming Booking" && (
            <section className="dashboard-section">
              <GroomingBooking />
            </section>
          )}

          {activeTab === "Customer Profiles" && (
            <section className="dashboard-section">
              <CustomerProfile />
            </section>
          )}

          {activeTab === "Service Reports" && (
            <section className="dashboard-section">
              <ReceptionistReport />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default ReceptionistDashboard;
