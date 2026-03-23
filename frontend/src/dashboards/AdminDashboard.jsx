import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import "../styles/DashboardTheme.css";
import "../styles/AdminOverview.css";
import OverviewTab from "../components/admin/OverviewTab";
import UsersTab from "../components/admin/UsersTab";
import CreateUserTab from "../components/admin/CreateUserTab";
import ReportsTab from "../components/admin/ReportsTab";
import LoginHistoryTab from "../components/admin/LoginHistoryTab";
import PayrollDashboard from "../components/payroll/PayrollDashboard";
import AttendanceTab from "../components/admin/AttendanceTab";
import Inventory from "../components/Inventory";
import InventoryReports from "../components/InventoryReports";
import { LoginContext } from "../context/LoginContext";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const { addLogoutEvent, currentUser } = useContext(LoginContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const handleLogout = () => {
    addLogoutEvent(
      currentUser?.name || "Admin User",
      currentUser?.role || "Administrator"
    );
    navigate("/login");
  };

  const adminTabs = [
    "Overview",
    "Users",
    "Create User",
    "Inventory",
    "Inventory Reports",
    "Reports",
    "Login History",
    "Payroll",
    "Attendance",
  ];

  const nonAdminTabs = ["Overview", "Users", "Reports", "Login History"];
  const tabsToShow = currentUser?.role === "Administrator" ? adminTabs : nonAdminTabs;

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Admin Dashboard</h2>
        <div className="header-actions">
          <span className="user-info">
            {currentUser?.name || "Admin User"} ({currentUser?.role || "Administrator"})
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
              {tabsToShow.map((tab) => (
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
          {activeTab === "Overview" && <OverviewTab />}
          {activeTab === "Users" && <UsersTab />}
          {activeTab === "Create User" && currentUser?.role === "Administrator" && <CreateUserTab />}
          {activeTab === "Inventory" && currentUser?.role === "Administrator" && <Inventory />}
          {activeTab === "Inventory Reports" && currentUser?.role === "Administrator" && <InventoryReports />}
          {activeTab === "Reports" && <ReportsTab />}
          {activeTab === "Login History" && <LoginHistoryTab />}
          {activeTab === "Payroll" && currentUser?.role === "Administrator" && <PayrollDashboard />}
          {activeTab === "Attendance" && currentUser?.role === "Administrator" && <AttendanceTab />}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
