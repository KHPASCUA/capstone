import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import AppointmentsTab from "../components/veterinary/AppointmentsTab";
import MedicalHistoryTab from "../components/veterinary/MedicalHistoryTab";
import CustomerProfilesTab from "../components/veterinary/CustomerProfilesTab";
import ReportsTab from "../components/veterinary/ReportsTab";
import "../styles/VeterinaryDashboard.css";
import "../styles/DashboardTheme.css";
import "../styles/RbacShell.css";

export default function VeterinaryDashboard() {
  const [activeTab, setActiveTab] = useState("Appointments");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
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

  const exportToCSV = (data, filename) => {
    if (!data || data.length === 0) return;
    const csvRows = [];
    const headers = Object.keys(data[0]);
    csvRows.push(headers.join(","));
    for (const row of data) {
      const values = headers.map((header) => `"${row[header]}"`);
      csvRows.push(values.join(","));
    }
    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const printSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const printContents = section.innerHTML;
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  const role = (currentUser?.role || "").toLowerCase();
  const tabs =
    role === "vet_assistant"
      ? ["Appointments", "Medical History", "Customer Profiles"]
      : ["Appointments", "Medical History", "Customer Profiles", "Clinical Reports"];

  const renderTab = () => {
    switch (activeTab) {
      case "Appointments":
        return <AppointmentsTab exportToCSV={exportToCSV} printSection={printSection} />;
      case "Medical History":
        return <MedicalHistoryTab exportToCSV={exportToCSV} printSection={printSection} />;
      case "Customer Profiles":
        return <CustomerProfilesTab />;
      case "Clinical Reports":
        return <ReportsTab />;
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
          {tabs.map((tab) => (
            <li key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
              <span className="nav-icon">🩺</span>
              <span>{tab}</span>
            </li>
          ))}
        </ul>
        <button className="rbac-logout" onClick={handleLogout}>Logout</button>
      </aside>

      <div className="rbac-main">
        <header className="rbac-topbar">
          <div>
            <h1>Good {darkMode ? "evening" : "day"}, {currentUser?.name || "Veterinary User"}</h1>
            <p>Clinic tools and patient records.</p>
          </div>
          <div className="rbac-top-actions">
            <button className="rbac-add-btn" onClick={() => setActiveTab("Appointments")}>New Appointment</button>
            <button className="rbac-add-btn" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <div className="rbac-icon-bubble">🔔</div>
            <div className="rbac-profile-chip">
              <div className="rbac-profile-avatar">{(currentUser?.name || "V").charAt(0)}</div>
              <div>
                <strong>{currentUser?.name || "Vet User"}</strong>
                <span>{currentUser?.role || "Veterinary"}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="rbac-scroll">{renderTab()}</div>
      </div>
    </div>
  );
}
