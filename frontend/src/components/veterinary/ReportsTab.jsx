import React, { useContext, useState } from "react";
import { VeterinaryContext } from "../../context/VeterinaryContext";
import "../../styles/VetReportsTab.css";

function ReportsTab() {
  const { appointments } = useContext(VeterinaryContext);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredAppointments = appointments.filter((appointment) => {
    if (!startDate || !endDate) {
      return true;
    }

    return appointment.date >= startDate && appointment.date <= endDate;
  });

  const totalAppointments = filteredAppointments.length;
  const totalRevenue = filteredAppointments.reduce(
    (sum, appointment) => sum + Number(appointment.fee || 0),
    0
  );

  return (
    <section className="dashboard-section" id="reports-section">
      <div className="section-header-row">
        <div>
          <h3>Clinical Reports</h3>
          <p>Monitor appointment volume, status trends, and veterinary service revenue.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{totalAppointments} appointments</span>
        </div>
      </div>

      <div className="report-controls card">
        <div className="form-row">
          <label>
            From:
            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>
          <label>
            To:
            <input
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>
        </div>

        <div className="quick-filters">
          <button onClick={() => { setStartDate(""); setEndDate(""); }}>All</button>
          <button
            onClick={() => {
              const today = new Date().toISOString().split("T")[0];
              setStartDate(today);
              setEndDate(today);
            }}
          >
            Today
          </button>
          <button
            onClick={() => {
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              setStartDate(weekAgo.toISOString().split("T")[0]);
              setEndDate(new Date().toISOString().split("T")[0]);
            }}
          >
            Last 7 Days
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="reports-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Customer</th>
              <th>Pet</th>
              <th>Type</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-state">No appointments found for the selected range.</td>
              </tr>
            ) : (
              filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>{appointment.customer}</td>
                  <td>{appointment.pet}</td>
                  <td>{appointment.type}</td>
                  <td>{appointment.reason}</td>
                  <td>
                    <span className={`status-pill ${String(appointment.status || "").toLowerCase().replace(/\s+/g, "-")}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>PHP {Number(appointment.fee || 0).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="ledger-section card">
        <h3>Summary</h3>
        <p>Total Appointments: {totalAppointments}</p>
        <p>Total Revenue: PHP {totalRevenue.toLocaleString()}</p>
      </div>
    </section>
  );
}

export default ReportsTab;
