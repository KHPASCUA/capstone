import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CashierDashboard.css";
import "../styles/DashboardTheme.css";
import POS from "../components/POS";
import { LoginContext } from "../context/LoginContext";

function CashierDashboard() {
  const [activeTab, setActiveTab] = useState("POS");
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );
  const { currentUser, logout } = useContext(LoginContext);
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
    <div className="cashier-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Cashier Dashboard</h2>
        <div className="header-actions">
          <span className="user-info">
            {currentUser?.name || "Cashier User"} ({currentUser?.role || "Cashier"})
          </span>
          <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <nav className="dashboard-nav">
            <ul>
              <li
                className={activeTab === "POS" ? "active" : ""}
                onClick={() => setActiveTab("POS")}
              >
                POS
              </li>
            </ul>
          </nav>
        </aside>

        <main className="dashboard-content">
          {activeTab === "POS" && <POS setActiveTab={setActiveTab} />}
        </main>
      </div>
    </div>
  );
}

export default CashierDashboard;
