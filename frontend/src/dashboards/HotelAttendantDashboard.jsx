import React from "react";
import "../styles/DashboardTheme.css";

const HotelAttendantDashboard = () => {
  return (
    <div className="receptionist-dashboard">
      <header className="dashboard-header">
        <h2>Pet Hotel Attendant</h2>
        <div className="header-actions">
          <span className="user-info">Hotel Attendant</span>
        </div>
      </header>
      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <nav className="dashboard-nav">
            <ul>
              <li className="active">Boarding</li>
            </ul>
          </nav>
        </aside>
        <main className="dashboard-content">
          <section className="dashboard-section">
            <h3>Boarding Management</h3>
            <p>Check-in/out and monitor kennel availability (placeholder).</p>
            <ul>
              <li>View boarding reservations</li>
              <li>Update check-in / check-out status</li>
              <li>Record pet stay notes</li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
};

export default HotelAttendantDashboard;
