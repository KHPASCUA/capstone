import React from "react";
import "../styles/DashboardTheme.css";
import "../styles/RbacShell.css";

const cards = [
  { label: "Sales performance", detail: "MTD gross ₱210k", icon: "📈" },
  { label: "Service utilization", detail: "Grooming +18% WoW", icon: "🛁" },
  { label: "Hotel occupancy", detail: "78% occupied", icon: "🏨" },
  { label: "Inventory levels", detail: "4 low-stock alerts", icon: "📦" },
  { label: "Staff activity", detail: "View-only access", icon: "👥" },
];

function OwnerDashboard() {
  return (
    <div className="rbac-frame">
      <aside className="rbac-sidebar">
        <div className="rbac-logo-stack">
          <div className="rbac-logo-mark">P</div>
          <div className="logo-text">Powesome</div>
        </div>
        <ul className="rbac-nav">
          <li className="active">
            <span className="nav-icon">📊</span>
            <span>Reports</span>
          </li>
        </ul>
      </aside>

      <div className="rbac-main">
        <header className="rbac-topbar">
          <div>
            <h1>Good day, Owner/Manager</h1>
            <p>High-level read-only overview.</p>
          </div>
          <div className="rbac-top-actions">
            <div className="rbac-icon-bubble">🔔</div>
            <div className="rbac-profile-chip">
              <div className="rbac-profile-avatar">O</div>
              <div>
                <strong>Owner</strong>
                <span>Owner/Manager</span>
              </div>
            </div>
          </div>
        </header>

        <div className="rbac-scroll">
          <div className="overview-grid">
            {cards.map((c) => (
              <div key={c.label} className="overview-card blue">
                <div className="stat-value">{c.icon}</div>
                <div className="stat-label">{c.label}</div>
                <div className="stat-note">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerDashboard;
