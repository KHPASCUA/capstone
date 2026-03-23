import React, { useContext } from "react";
import { VeterinaryContext } from "../../context/VeterinaryContext";
import "../../styles/MedicalHistoryTab.css";

function MedicalHistoryTab({ exportToCSV, printSection }) {
  const { medicalHistory, deleteMedicalRecord } = useContext(VeterinaryContext);
  const grandTotal = medicalHistory.reduce((sum, record) => sum + Number(record.fee || 0), 0);

  return (
    <section className="dashboard-section" id="medical-history-section">
      <div className="section-header-row">
        <div>
          <h3>Medical History</h3>
          <p>Review completed consultations, diagnoses, treatments, and clinical records.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">PHP {grandTotal.toLocaleString()} total revenue</span>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Pet Name</th>
              <th>Patient Details</th>
              <th>Owner</th>
              <th>Last Visit</th>
              <th>Diagnosis</th>
              <th>Treatment</th>
              <th>Total Fee</th>
              <th>Time In</th>
              <th>Time Out</th>
              <th>Duration</th>
              <th>Records</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {medicalHistory.length > 0 ? (
              <>
                {medicalHistory.map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.petName}</td>
                    <td>
                      <div className="patient-detail-stack">
                        <span>{record.petProfile?.type || "-"} / {record.petProfile?.breed || "-"}</span>
                        <span>{record.petProfile?.age || "-"} / {record.petProfile?.sex || "-"}</span>
                        <span>{record.petProfile?.color || "-"}</span>
                      </div>
                    </td>
                    <td>{record.owner}</td>
                    <td>{record.lastVisit}</td>
                    <td>{record.diagnosis}</td>
                    <td>{record.treatment}</td>
                    <td><strong>PHP {Number(record.fee || 0).toLocaleString()}</strong></td>
                    <td>{record.timeIn || "-"}</td>
                    <td>{record.timeOut || "-"}</td>
                    <td>{record.duration || "-"}</td>
                    <td>
                      {(record.records || []).length > 0 ? (
                        <ul>
                          {record.records.map((item, index) => (
                            <li key={index}>
                              {item.item} - PHP {Number(item.price || 0).toLocaleString()}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        "No records"
                      )}
                    </td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteMedicalRecord(record.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="summary-row">
                  <td colSpan="7"><strong>Grand Total Revenue</strong></td>
                  <td colSpan="6"><strong>PHP {grandTotal.toLocaleString()}</strong></td>
                </tr>
              </>
            ) : (
              <tr>
                <td colSpan="13" className="empty-state">No medical records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="actions">
        <button
          className="export-btn"
          onClick={() => exportToCSV(medicalHistory, "medical_history.csv")}
        >
          Export CSV
        </button>
        <button
          className="print-btn"
          onClick={() => printSection("medical-history-section")}
        >
          Print
        </button>
      </div>
    </section>
  );
}

export default MedicalHistoryTab;
