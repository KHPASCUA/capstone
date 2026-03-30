import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import POS from "../components/POS";
import "../styles/CashierDashboard.css";

const CashierDashboard = () => {
  const { currentUser, logout } = useContext(LoginContext);
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState("POS");

  const modules = [
    { key: "POS", label: "Point of Sale", icon: "🛒" },
    { key: "Reports", label: "Receipt History", icon: "🧾" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="cashier-frame">
      <aside className="cashier-sidebar">
        <div className="logo-stack">
          <div className="logo-mark">P</div>
          <div className="logo-text">Powesome</div>
        </div>
        <ul className="cashier-nav">
          {modules.map((m) => (
            <li key={m.key}>
              <button
                className={activeModule === m.key ? "active" : ""}
                onClick={() => setActiveModule(m.key)}
              >
                <span className="nav-icon">{m.icon}</span>
                {m.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="logout-btn full-width" onClick={handleLogout}>Logout</button>
      </aside>

      <div className="cashier-main">
        <header className="cashier-topbar">
          <div>
            <h1>Good morning, {currentUser?.name || "Cashier User"}</h1>
            <p>Here&apos;s your dashboard overview.</p>
          </div>
          <div className="top-actions">
            <button className="add-product">+ Add Product</button>
            <div className="icon-bubble">🔔</div>
            <div className="profile-chip">
              <div className="profile-avatar">{(currentUser?.name || "C").charAt(0)}</div>
              <div>
                <strong>{currentUser?.name || "Cashier User"}</strong>
                <span>{currentUser?.role || "Cashier"}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="cashier-scroll">
          <POS
            activeSection={activeModule}
            onSectionChange={setActiveModule}
            hideTabs
          />
        </div>
      </div>
    </div>
  );
};

export default CashierDashboard;
