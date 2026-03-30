import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import UsersTab from "../components/admin/UsersTab";
import CreateUserTab from "../components/admin/CreateUserTab";
import ReportsTab from "../components/admin/ReportsTab";
import LoginHistoryTab from "../components/admin/LoginHistoryTab";
import PayrollDashboard from "../components/payroll/PayrollDashboard";
import AttendanceTab from "../components/admin/AttendanceTab";
import "../styles/DashboardTheme.css";
import "./AdminDashboard.css";
import "../styles/RbacShell.css";

const OverviewCards = ({ onNavigate }) => {
  const stats = [
    { label: "Daily appointments", value: 18, note: "Upcoming today", tone: "blue", target: "Reports" },
    { label: "Boarding reservations today", value: 7, note: "3 check-ins by 2pm", tone: "orange", target: "Reports" },
    { label: "Available kennels", value: 12, note: "4 reserved", tone: "green", target: "Reports" },
    { label: "Low stock alerts", value: 4, note: "Food, meds, disposables", tone: "red", target: "Reports" },
    { label: "Sales summary", value: "₱45,320", note: "MTD net sales", tone: "teal", target: "Reports" },
    { label: "Notifications", value: 5, note: "Pending approvals", tone: "purple", target: "Login History" },
  ];

  const lowStock = [
    { item: "Heartworm meds", qty: 6 },
    { item: "Kitten kibble 3kg", qty: 8 },
    { item: "Gauze pads", qty: 12 },
    { item: "Hydrogen peroxide", qty: 5 },
  ];

  const notifications = [
    "2 new password reset requests",
    "Owner approval pending for 1 staff",
    "System logs flagged 1 API error",
    "Inventory audit scheduled 4:00 PM",
  ];

  const reports = [
    { label: "Appointment reports", target: "Reports" },
    { label: "Boarding reports", target: "Reports" },
    { label: "Inventory reports", target: "Reports" },
    { label: "Customer reports", target: "Reports" },
    { label: "Sales reports", target: "Reports" },
  ];

  const settings = [
    { label: "Clinic settings" },
    { label: "Operating hours" },
    { label: "Notification settings" },
    { label: "System logs" },
  ];

  return (
    <div className="overview-shell">
      <div className="overview-grid">
        {stats.map((s) => (
          <button
            key={s.label}
            className={`overview-card ${s.tone}`}
            onClick={() => s.target && onNavigate?.(s.target)}
          >
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-note">{s.note}</div>
          </button>
        ))}
      </div>

      <div className="overview-columns">
        <div className="panel">
          <div className="panel-head">
            <h4>Low stock alerts</h4>
            <span className="pill pill-warn">4 items</span>
          </div>
          <ul className="list">
            {lowStock.map((i) => (
              <li key={i.item}>
                <span>{i.item}</span>
                <span className="pill pill-red">Qty {i.qty}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h4>Notifications</h4>
            <span className="pill pill-info">{notifications.length}</span>
          </div>
          <ul className="list">
            {notifications.map((n, idx) => (
              <li key={idx}>{n}</li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h4>Reports shortcuts</h4>
          </div>
          <div className="chips">
            {reports.map((r) => (
              <button key={r.label} className="chip ghost" onClick={() => onNavigate?.(r.target)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h4>System settings</h4>
          </div>
          <div className="chips">
            {settings.map((s) => (
              <button key={s.label} className="chip ghost" onClick={() => onNavigate?.("Reports")}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const NAV_ITEMS = [
  { key: "Dashboard", label: "Dashboard", icon: "🏠" },
  { key: "Users", label: "User Management", icon: "👥" },
  { key: "Create User", label: "Create User", icon: "➕" },
  { key: "Reports", label: "Reports", icon: "📊" },
  { key: "Login History", label: "Login History", icon: "🕑" },
  { key: "Payroll", label: "Payroll", icon: "💵" },
  { key: "Attendance", label: "Attendance", icon: "📅" },
];

function AdminDashboard() {
  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const { currentUser, logout } = useContext(LoginContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.remove("dark-mode");
  }, []);

  const role = (currentUser?.role || "").toLowerCase();
  const isOwner = role === "owner_manager";
  const allowedTabs = isOwner
    ? ["Users", "Reports", "Login History", "Payroll"]
    : NAV_ITEMS.map((i) => i.key);

  const nav = NAV_ITEMS.filter((i) => allowedTabs.includes(i.key));

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const renderTab = () => {
    switch (active) {
      case "Dashboard":
        return <OverviewCards onNavigate={setActive} />;
      case "Users":
        return <UsersTab searchTermProp={search} onSearchChange={setSearch} showFilters={false} />;
      case "Create User":
        return isOwner ? null : <CreateUserTab />;
      case "Reports":
        return <ReportsTab onNavigate={setActive} />;
      case "Login History":
        return <LoginHistoryTab />;
      case "Payroll":
        return <PayrollDashboard />;
      case "Attendance":
        return isOwner ? null : <AttendanceTab />;
      default:
        return null;
    }
  };

  return (
    <div className="rbac-frame">
      <aside className="rbac-sidebar">
        <div className="rbac-logo-stack">
          <div className="rbac-logo-mark">P</div>
          <div className="logo-text">Powesome</div>
        </div>
        <ul className="rbac-nav">
          {nav.map((item) => (
            <li key={item.key} className={active === item.key ? "active" : ""}>
              <button className={active === item.key ? "active" : ""} onClick={() => setActive(item.key)}>
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <button className="rbac-logout" onClick={handleLogout}>Logout</button>
      </aside>

      <div className="rbac-main">
        <header className="rbac-topbar">
          <div>
            <h1>Good morning, {currentUser?.name || "Admin"}</h1>
            <p>Here&apos;s your dashboard overview.</p>
          </div>
          <div className="rbac-top-actions">
            {!isOwner && (
              <button className="rbac-add-btn" onClick={() => setActive("Create User")}>
                + Add New User
              </button>
            )}
            <div className="rbac-icon-bubble" title="Notifications">🔔</div>
            <div className="rbac-profile-chip">
              <div className="rbac-profile-avatar">{(currentUser?.name || "AU").charAt(0)}</div>
              <div>
                <strong>{currentUser?.name || "Admin User"}</strong>
                <span>{currentUser?.role || "Administrator"}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="reception-scroll">
          <div className="search-bar">
            <span className="search-icon" aria-hidden>S</span>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="admin-card">{renderTab()}</div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
