import React, { useState, useContext } from "react";
import "./ReceptionistDashboard.css";
import "../styles/DashboardTheme.css";
import "../styles/DarkModeTheme.css";
import { useNavigate } from "react-router-dom";
import ReceptionistReport from "../components/receptionist/ReceptionistReport";
import DarkModeToggle from "../components/DarkModeToggle";
import { LoginContext } from "../context/LoginContext";
import { useDarkMode } from "../context/DarkModeContext";

function ReceptionistDashboard() {
  const { currentUser, logout } = useContext(LoginContext);
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [activeTab, setActiveTab] = useState("Hotel Booking");
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="receptionist-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Receptionist Dashboard</h2>
        <div className="header-actions">
          <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
          <span className="user-info">
            {currentUser?.name || "Receptionist User"} ({currentUser?.role || "Receptionist"})
          </span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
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
              <h3>Hotel Booking Management</h3>
              <p>Manage pet hotel reservations and bookings.</p>
            </section>
          )}

          {activeTab === "Grooming Booking" && (
            <section className="dashboard-section">
              <h3>Grooming Booking Management</h3>
              <p>Manage pet grooming appointments and schedules.</p>
            </section>
          )}

          {activeTab === "Customer Profiles" && (
            <section className="dashboard-section">
              <h3>Customer Profiles</h3>
              <p>View and manage customer information and pet profiles.</p>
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
