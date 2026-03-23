import React from "react";

function HistoryModal({ pet, records = [], onClose }) {
  return (
    <div className="modal">
      <div className="modal-content modal-content-compact">
        <h4>Medical History: {pet?.name}</h4>
        {records.length ? (
          <ul className="history-list">
            {records.map((record) => (
              <li key={record.id}>
                {record.recordDate} - {record.diagnosis || "Consultation"}{record.treatment ? ` (${record.treatment})` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">No medical history found for this pet yet.</p>
        )}
        <div className="modal-actions">
          <button className="close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default HistoryModal;
