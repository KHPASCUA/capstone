import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./CashierDashboard.css";
import "../styles/DashboardTheme.css";
import "../styles/DarkModeTheme.css";
import "../styles/POS.css";
import "../styles/Receipt.css";
import "../styles/ReceiptHistory.css";
import POSTab from "../components/POS";
import ReceiptTab from "../components/ReceiptHistory";
import DarkModeToggle from "../components/DarkModeToggle";
import { LoginContext } from "../context/LoginContext";
import { useDarkMode } from "../context/DarkModeContext";

function CashierDashboard() {
  const [activeTab, setActiveTab] = useState("Point of Sale");
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { addLogoutEvent, currentUser } = useContext(LoginContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    addLogoutEvent();
    navigate("/login");
  };

  return (
    <div className="cashier-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Cashier Dashboard</h2>
        <div className="header-actions">
          <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
          <span className="user-info">{currentUser?.name} ({currentUser?.role})</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-shell">
        {/* Quick Stats Section */}
        <div className="cashier-stats">
          <div className="stat-card">
            <div className="stat-value">₱0</div>
            <div className="stat-label">Today's Sales</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Transactions</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Items Sold</div>
          </div>
        </div>

        <div className="dashboard-content-wrapper">
          <aside className="dashboard-sidebar">
            <nav className="dashboard-nav">
              <ul>
                {["Point of Sale", "Receipt History"].map((tab) => (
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
            {activeTab === "Point of Sale" && <POSTab setActiveTab={setActiveTab} />}
            {activeTab === "Receipt History" && <ReceiptTab setActiveTab={setActiveTab} />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default CashierDashboard;
