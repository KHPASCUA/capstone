import React, { useContext, useMemo, useState } from "react";
import { VeterinaryContext } from "../../context/VeterinaryContext";
import "../../styles/AppointmentsTab.css";

function AppointmentsTab() {
  const {
    appointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    customers,
    selectedCustomer,
    setSelectedCustomer,
  } = useContext(VeterinaryContext);

  const [form, setForm] = useState({
    customerId: "",
    petId: "",
    date: "",
    time: "",
    reason: "",
    fee: 500,
  });
  const [recordForm, setRecordForm] = useState({ item: "", price: "" });
  const [recordList, setRecordList] = useState([]);
  const [activeAppt, setActiveAppt] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCustomerData = useMemo(
    () => customers.find((customer) => String(customer.id) === String(form.customerId)),
    [customers, form.customerId]
  );

  const selectedPetData = useMemo(
    () => selectedCustomerData?.pets?.find((pet) => String(pet.id) === String(form.petId)),
    [selectedCustomerData, form.petId]
  );

  const activePetProfile = useMemo(() => {
    if (!activeAppt) {
      return null;
    }

    const activeCustomer = customers.find(
      (customer) => String(customer.id) === String(activeAppt.customerId)
    );

    return activeCustomer?.pets?.find(
      (pet) => String(pet.id) === String(activeAppt.petId)
    ) || null;
  }, [activeAppt, customers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addAppointment({
        petId: Number(form.petId),
        date: form.date,
        time: form.time,
        type: selectedPetData?.type || "General Consultation",
        reason: form.reason,
        fee: Number(form.fee),
      });

      setForm({
        customerId: "",
        petId: "",
        date: "",
        time: "",
        reason: "",
        fee: 500,
      });
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;
      alert("Add appointment failed: " + (firstValidationError || error.response?.data?.message || "Unknown error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartVisit = async (appointment) => {
    try {
      if (appointment.status === "Pending" || appointment.status === "Confirmed") {
        await updateAppointment(appointment.id, {
          ...appointment,
          status: "In Progress",
          timeIn: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }),
        });
      } else if (appointment.status === "In Progress") {
        setActiveAppt({ ...appointment, diagnosis: appointment.diagnosis || "", treatment: appointment.treatment || "" });
        setRecordList(appointment.records || []);
        setRecordForm({ item: "", price: "" });
      }
    } catch (error) {
      alert("Update appointment failed: " + (error.response?.data?.message || "Unknown error"));
    }
  };

  const handleAddRecord = () => {
    if (!recordForm.item || !recordForm.price) {
      return;
    }

    setRecordList((prev) => [
      ...prev,
      { item: recordForm.item, price: Number(recordForm.price) },
    ]);
    setRecordForm({ item: "", price: "" });
  };

  const handleCompleteAppointment = async () => {
    if (!activeAppt?.diagnosis || !activeAppt?.treatment) {
      alert("Please enter diagnosis and treatment before completing.");
      return;
    }

    if (recordList.length === 0) {
      alert("Please add at least one record before completing.");
      return;
    }

    try {
      await updateAppointment(activeAppt.id, {
        ...activeAppt,
        status: "Completed",
        timeOut: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }),
        diagnosis: activeAppt.diagnosis,
        treatment: activeAppt.treatment,
        records: recordList,
        fee: Number(activeAppt.fee || 0) + recordList.reduce((sum, item) => sum + Number(item.price || 0), 0),
      });

      setActiveAppt(null);
      setRecordList([]);
      setRecordForm({ item: "", price: "" });
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;
      alert("Complete appointment failed: " + (firstValidationError || error.response?.data?.message || "Unknown error"));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this appointment?")) {
      return;
    }

    try {
      await deleteAppointment(id);
    } catch (error) {
      alert("Delete appointment failed: " + (error.response?.data?.message || "Unknown error"));
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const todaysAppointments = appointments.filter((appointment) => appointment.date === today);

  return (
    <section className="dashboard-section">
      <h3>Appointments</h3>

      <form onSubmit={handleSubmit} className="appointment-form card">
        <div className="form-row">
          <select
            value={form.customerId}
            onChange={(e) => setForm({ ...form, customerId: e.target.value, petId: "" })}
            required
          >
            <option value="">Select Customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>

          <select
            value={form.petId}
            onChange={(e) => setForm({ ...form, petId: e.target.value })}
            required
            disabled={!selectedCustomerData}
          >
            <option value="">Select Pet</option>
            {(selectedCustomerData?.pets || []).map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name}
              </option>
            ))}
          </select>

          <input value={selectedPetData?.type || ""} placeholder="Pet Type" readOnly />
        </div>

        {selectedPetData ? (
          <div className="pet-quick-summary">
            <p><strong>Breed:</strong> {selectedPetData.breed || "-"}</p>
            <p><strong>Age:</strong> {selectedPetData.age || "-"}</p>
            <p><strong>Sex:</strong> {selectedPetData.sex || "-"}</p>
            <p><strong>Color:</strong> {selectedPetData.color || "-"}</p>
          </div>
        ) : null}

        <div className="form-row">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
          <input
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            required
          />
          <input
            type="number"
            min="0"
            value={form.fee}
            onChange={(e) => setForm({ ...form, fee: e.target.value })}
            placeholder="Fee"
          />
        </div>

        <div className="form-row">
          <input
            placeholder="Reason for Visit"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            required
          />
        </div>

        <button type="submit" className="schedule-btn" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Add Appointment"}
        </button>
      </form>

      <h3>Today's Appointments - {today}</h3>
      <table>
        <thead>
          <tr>
            <th>Customer</th><th>Pet</th><th>Type</th><th>Date</th><th>Time</th><th>Reason</th>
            <th>Status</th><th>Time In</th><th>Time Out</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {todaysAppointments.length === 0 ? (
            <tr><td colSpan="10" className="empty-state">No appointments scheduled for today.</td></tr>
          ) : (
            todaysAppointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.customer}</td>
                <td>{appointment.pet}</td>
                <td>{appointment.type}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.reason}</td>
                <td><span className={`status ${appointment.status.toLowerCase().replace(/\s+/g, "-")}`}>{appointment.status}</span></td>
                <td>{appointment.timeIn || "-"}</td>
                <td>{appointment.timeOut || "-"}</td>
                <td>
                  {appointment.status !== "Completed" ? (
                    <button
                      className={appointment.status === "In Progress" ? "complete-btn" : "start-btn"}
                      onClick={() => handleStartVisit(appointment)}
                    >
                      {appointment.status === "In Progress" ? "Complete" : "Start"}
                    </button>
                  ) : (
                    <button disabled className="done-btn">Done</button>
                  )}
                  <button onClick={() => handleDelete(appointment.id)}>Delete</button>
                  <button
                    onClick={() =>
                      setSelectedCustomer(customers.find((customer) => customer.id === appointment.customerId) || null)
                    }
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {activeAppt && (
        <div className="modal">
          <div className="modal-content">
            <h4>Complete Appointment for {activeAppt.customer}</h4>

            {activePetProfile ? (
              <div className="patient-chart-card">
                <h5>Patient Chart</h5>
                <div className="patient-chart-grid">
                  <p><strong>Pet:</strong> {activePetProfile.name}</p>
                  <p><strong>Type:</strong> {activePetProfile.type || "-"}</p>
                  <p><strong>Breed:</strong> {activePetProfile.breed || "-"}</p>
                  <p><strong>Age:</strong> {activePetProfile.age || "-"}</p>
                  <p><strong>Sex:</strong> {activePetProfile.sex || "-"}</p>
                  <p><strong>Color:</strong> {activePetProfile.color || "-"}</p>
                  <p><strong>Birthdate:</strong> {activePetProfile.birthdate || "-"}</p>
                  <p><strong>Notes:</strong> {activePetProfile.notes || "None"}</p>
                </div>
              </div>
            ) : null}

            <label>Diagnosis:</label>
            <input
              type="text"
              value={activeAppt.diagnosis}
              onChange={(e) => setActiveAppt({ ...activeAppt, diagnosis: e.target.value })}
            />

            <label>Treatment:</label>
            <input
              type="text"
              value={activeAppt.treatment}
              onChange={(e) => setActiveAppt({ ...activeAppt, treatment: e.target.value })}
            />

            <label>Description:</label>
            <input
              type="text"
              value={recordForm.item}
              onChange={(e) => setRecordForm({ ...recordForm, item: e.target.value })}
            />

            <label>Cost:</label>
            <input
              type="number"
              value={recordForm.price}
              onChange={(e) => setRecordForm({ ...recordForm, price: e.target.value })}
            />
            <button onClick={handleAddRecord}>Add Item</button>

            <h5>Items Added:</h5>
            <ul>
              {recordList.map((record, idx) => (
                <li key={idx}>{record.item} - PHP {Number(record.price || 0).toLocaleString()}</li>
              ))}
            </ul>

            <p><strong>Total Fee:</strong> PHP {(Number(activeAppt.fee || 0) + recordList.reduce((sum, record) => sum + Number(record.price || 0), 0)).toFixed(2)}</p>

            <div style={{ marginTop: "10px" }}>
              <button onClick={handleCompleteAppointment} className="complete-btn">Complete</button>
              <button onClick={() => setActiveAppt(null)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {selectedCustomer && (
        <div className="modal">
          <div className="modal-content">
            <h4>Customer Profile: {selectedCustomer.name}</h4>
            <p><strong>Contact:</strong> {selectedCustomer.contact}</p>
            <div className="profile-pet-list">
              <h5>Registered Pets</h5>
              {selectedCustomer.pets.map((pet) => (
                <div key={pet.id} className="pet-profile-card">
                  <p><strong>Name:</strong> {pet.name}</p>
                  <p><strong>Type / Breed:</strong> {pet.type || "-"} / {pet.breed || "-"}</p>
                  <p><strong>Age / Sex:</strong> {pet.age || "-"} / {pet.sex || "-"}</p>
                  <p><strong>Color:</strong> {pet.color || "-"}</p>
                  <p><strong>Birthdate:</strong> {pet.birthdate || "-"}</p>
                  <p><strong>Notes:</strong> {pet.notes || "None"}</p>
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="close-btn" onClick={() => setSelectedCustomer(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AppointmentsTab;
