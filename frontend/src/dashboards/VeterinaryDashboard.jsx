import React, { useContext, useState } from "react";
import "./VeterinaryDashboard.css";
import "../styles/DashboardTheme.css";
import "../styles/DarkModeTheme.css";
import "../styles/MedicalHistoryTab.css";
import "../styles/VetReportsTab.css";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import { useDarkMode } from "../context/DarkModeContext";
import AppointmentsTab from "../components/veterinary/AppointmentsTab";
import MedicalHistoryTab from "../components/veterinary/MedicalHistoryTab";
import CustomerProfilesTab from "../components/veterinary/CustomerProfilesTab";
import ReportsTab from "../components/veterinary/ReportsTab";
import DarkModeToggle from "../components/DarkModeToggle";

export default function VeterinaryDashboard() {
  const [activeTab, setActiveTab] = useState("Appointments");
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { currentUser, logout } = useContext(LoginContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function exportToCSV(data, filename) {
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
    link.setAttribute("hidden", "");
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function printSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const printContents = section.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  }

  return (
    <div className="veterinary-dashboard">
      <header className="dashboard-header">
        <h2>Pawesome Retreat Inc. Veterinary Dashboard</h2>
        <div className="header-actions">
          <DarkModeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
          <span className="user-info">{currentUser?.name} ({currentUser?.role})</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <nav className="dashboard-nav">
            <ul>
              {[
                "Appointments",
                "Medical History",
                "Customer Profiles",
                "Clinical Reports",
              ].map((tab) => (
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
          {activeTab === "Appointments" && (
            <AppointmentsTab
              exportToCSV={exportToCSV}
              printSection={printSection}
            />
          )}
          {activeTab === "Medical History" && (
            <MedicalHistoryTab
              exportToCSV={exportToCSV}
              printSection={printSection}
            />
          )}
          {activeTab === "Customer Profiles" && <CustomerProfilesTab />}
          {activeTab === "Clinical Reports" && <ReportsTab />}
        </main>
      </div>
    </div>
  );
}
