import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import "../styles/DashboardTheme.css";
import "../styles/DarkModeTheme.css";
import "../styles/AdminOverview.css";
import UsersTab from "../components/admin/UsersTab";
import CreateUserTab from "../components/admin/CreateUserTab";
import ReportsTab from "../components/admin/ReportsTab";
import LoginHistoryTab from "../components/admin/LoginHistoryTab";
import PayrollDashboard from "../components/payroll/PayrollDashboard";
import AttendanceTab from "../components/admin/AttendanceTab";
import Inventory from "../components/Inventory";
import InventoryReports from "../components/InventoryReports";
import DarkModeToggle from "../components/DarkModeToggle";
import { LoginContext } from "../context/LoginContext";
import { useDarkMode } from "../context/DarkModeContext";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { addLogoutEvent, currentUser } = useContext(LoginContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    addLogoutEvent(
      currentUser?.name || "Admin User",
      currentUser?.role || "Administrator"
    );
    navigate("/login");
  };

  const adminTabs = [
    { id: "Dashboard", label: "Dashboard", icon: "📊" },
    { id: "Users", label: "Users", icon: "👥" },
    { id: "Create User", label: "Create User", icon: "➕" },
    { id: "Inventory", label: "Inventory", icon: "📦" },
    { id: "Inventory Reports", label: "Inventory Reports", icon: "📈" },
    { id: "Reports", label: "Reports", icon: "📋" },
    { id: "Login History", label: "Login History", icon: "🔐" },
    { id: "Payroll", label: "Payroll", icon: "💰" },
    { id: "Attendance", label: "Attendance", icon: "⏰" },
  ];

  const nonAdminTabs = [
    { id: "Dashboard", label: "Dashboard", icon: "📊" },
    { id: "Users", label: "Users", icon: "👥" },
    { id: "Reports", label: "Reports", icon: "📋" },
    { id: "Login History", label: "Login History", icon: "🔐" },
  ];

  const tabsToShow = currentUser?.role === "Administrator" ? adminTabs : nonAdminTabs;

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <span className="logo-icon">🐾</span>
              <span className="logo-text">Pawesome</span>
            </div>
          </div>
          
          <div className="header-center">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button className="search-btn">
                <span>🔍</span>
              </button>
            </div>
          </div>
          
          <div className="header-right">
            <button 
              className="notification-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <span>🔔</span>
              <span className="notification-badge">3</span>
            </button>
            
            <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
            
            <div className="user-menu">
              <div className="user-avatar">👤</div>
              <span className="user-name">{currentUser?.name}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <ul className="nav-list">
              {tabsToShow.map((tab) => (
                <li
                  key={tab.id}
                  className={`nav-item ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="nav-icon">{tab.icon}</span>
                  <span className="nav-label">{tab.label}</span>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {activeTab === "Dashboard" && (
            <div className="dashboard-content">
              <div className="content-header">
                <h1>Dashboard</h1>
                <p>Welcome back, {currentUser?.name}!</p>
              </div>

              {/* Stats Cards */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div className="stat-info">
                    <h3>1,234</h3>
                    <p>Total Users</p>
                    <span className="stat-change positive">+12%</span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">🔐</div>
                  <div className="stat-info">
                    <h3>89</h3>
                    <p>Active Sessions</p>
                    <span className="stat-change positive">+5%</span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-info">
                    <h3>$45,678</h3>
                    <p>Total Revenue</p>
                    <span className="stat-change positive">+18%</span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">📦</div>
                  <div className="stat-info">
                    <h3>156</h3>
                    <p>New Orders</p>
                    <span className="stat-change positive">+23%</span>
                  </div>
                </div>
              </div>

              {/* Content Sections */}
              <div className="content-sections">
                <div className="chart-section">
                  <div className="section-card">
                    <div className="section-header">
                      <h2>Revenue Overview</h2>
                      <select className="period-select">
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 3 months</option>
                      </select>
                    </div>
                    <div className="chart-placeholder">
                      📊 Revenue Chart
                    </div>
                  </div>
                </div>

                <div className="activities-section">
                  <div className="section-card">
                    <div className="section-header">
                      <h2>Recent Activities</h2>
                      <button className="view-all-btn">View All</button>
                    </div>
                    <div className="activities-list">
                      <div className="activity-item">
                        <div className="activity-icon">👤</div>
                        <div className="activity-content">
                          <p className="activity-user">John Doe</p>
                          <p className="activity-desc">Created new user account</p>
                          <span className="activity-time">2 minutes ago</span>
                        </div>
                      </div>
                      
                      <div className="activity-item">
                        <div className="activity-icon">📦</div>
                        <div className="activity-content">
                          <p className="activity-user">Sarah Smith</p>
                          <p className="activity-desc">Updated inventory levels</p>
                          <span className="activity-time">15 minutes ago</span>
                        </div>
                      </div>
                      
                      <div className="activity-item">
                        <div className="activity-icon">📋</div>
                        <div className="activity-content">
                          <p className="activity-user">Mike Johnson</p>
                          <p className="activity-desc">Generated monthly report</p>
                          <span className="activity-time">1 hour ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <div className="section-card">
                  <div className="section-header">
                    <h2>Quick Actions</h2>
                  </div>
                  <div className="action-buttons">
                    <button className="action-btn primary">
                      <span>➕</span>
                      Create User
                    </button>
                    <button className="action-btn secondary">
                      <span>📋</span>
                      Generate Report
                    </button>
                    <button className="action-btn secondary">
                      <span>📦</span>
                      Update Inventory
                    </button>
                    <button className="action-btn secondary">
                      <span>💰</span>
                      Process Payroll
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Tab Content */}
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

      {/* Notifications Dropdown */}
      {showNotifications && (
        <div className="notifications-dropdown">
          <div className="notifications-header">
            <h3>Notifications</h3>
            <button className="mark-all-read">Mark all read</button>
          </div>
          <div className="notifications-list">
            <div className="notification-item unread">
              <div className="notification-icon">👤</div>
              <div className="notification-content">
                <p className="notification-title">New user registration</p>
                <p className="notification-desc">John Doe just created an account</p>
                <span className="notification-time">5 minutes ago</span>
              </div>
            </div>
            
            <div className="notification-item unread">
              <div className="notification-icon">📦</div>
              <div className="notification-content">
                <p className="notification-title">Low stock alert</p>
                <p className="notification-desc">Pet food inventory is running low</p>
                <span className="notification-time">15 minutes ago</span>
              </div>
            </div>
            
            <div className="notification-item">
              <div className="notification-icon">💰</div>
              <div className="notification-content">
                <p className="notification-title">Payment received</p>
                <p className="notification-desc">$250 payment from customer order</p>
                <span className="notification-time">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
