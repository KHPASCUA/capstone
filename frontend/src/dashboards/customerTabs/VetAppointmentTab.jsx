import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { LoginContext } from "../../context/LoginContext";

const APPOINTMENT_TYPES = [
  { value: "General Checkup", label: "General Checkup - PHP 650", fee: 650 },
  { value: "Vaccination", label: "Vaccination - PHP 400", fee: 400 },
  { value: "Minor Treatment", label: "Minor Treatment - PHP 900", fee: 900 },
];

const formatDatePart = (value) => String(value).slice(0, 10);

const formatTimePart = (value) => {
  const source = String(value);

  if (source.includes("T")) {
    return source.slice(11, 16);
  }

  return source.slice(0, 5);
};

function VetAppointmentTab() {
  const { currentUser } = useContext(LoginContext);
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    petId: "",
    appointmentType: "",
    preferredDate: "",
    preferredTime: "",
    reason: "",
  });

  useEffect(() => {
    if (!currentUser?.id) {
      return;
    }

    const loadAppointmentData = async () => {
      setLoading(true);
      setError("");

      try {
        const [petsResponse, appointmentsResponse] = await Promise.all([
          axios.get("/api/pets"),
          axios.get("/api/appointments"),
        ]);

        const ownedPets = (petsResponse.data ?? []).filter(
          (pet) => Number(pet.owner_id) === Number(currentUser.id)
        );

        const ownedPetIds = new Set(ownedPets.map((pet) => Number(pet.id)));
        const ownedAppointments = (appointmentsResponse.data ?? [])
          .filter((appointment) => ownedPetIds.has(Number(appointment.pet_id)))
          .sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date));

        setPets(ownedPets);
        setAppointments(ownedAppointments);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load appointment data.");
      } finally {
        setLoading(false);
      }
    };

    loadAppointmentData();
  }, [currentUser?.id]);

  const estimatedFee = useMemo(
    () => APPOINTMENT_TYPES.find((type) => type.value === formData.appointmentType)?.fee ?? 0,
    [formData.appointmentType]
  );

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      await axios.post(
        "/api/appointments",
        {
          pet_id: formData.petId,
          appointment_date: `${formData.preferredDate} ${formData.preferredTime}`,
          service_type: formData.appointmentType,
          notes: formData.reason,
          status: "Pending",
          fee: estimatedFee,
        },
        {
          headers: {
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
        }
      );

      setFormData({
        petId: "",
        appointmentType: "",
        preferredDate: "",
        preferredTime: "",
        reason: "",
      });
      setMessage("Veterinary appointment scheduled successfully.");
      setLoading(true);
      const [petsResponse, appointmentsResponse] = await Promise.all([
        axios.get("/api/pets"),
        axios.get("/api/appointments"),
      ]);
      const ownedPets = (petsResponse.data ?? []).filter(
        (pet) => Number(pet.owner_id) === Number(currentUser.id)
      );
      const ownedPetIds = new Set(ownedPets.map((pet) => Number(pet.id)));
      const ownedAppointments = (appointmentsResponse.data ?? [])
        .filter((appointment) => ownedPetIds.has(Number(appointment.pet_id)))
        .sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date));
      setPets(ownedPets);
      setAppointments(ownedAppointments);
    } catch (requestError) {
      const validationErrors = requestError.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      setError(firstValidationError || requestError.response?.data?.message || "Failed to schedule appointment.");
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  const handleDelete = async (appointmentId) => {
    setError("");
    setMessage("");

    try {
      await axios.delete(`/api/appointments/${appointmentId}`, {
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      setAppointments((prev) => prev.filter((appointment) => appointment.id !== appointmentId));
      setMessage("Appointment removed successfully.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to remove appointment.");
    }
  };

  const petNameForId = (petId) =>
    pets.find((pet) => Number(pet.id) === Number(petId))?.name ?? "Unknown Pet";

  return (
    <section className="dashboard-section vet-appointment-section">
      <div className="section-header-row">
        <div>
          <h3>Schedule Veterinary Appointment</h3>
          <p>Request a consultation, choose a service type, and track your appointment status.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{appointments.length} saved appointments</span>
        </div>
      </div>
      {message ? <p className="success-message">{message}</p> : null}
      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p>Loading your veterinary appointments...</p> : null}
      <form className="vet-appointment-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Your Pet</label>
          <select name="petId" value={formData.petId} onChange={handleChange} required>
            <option value="">Choose a pet</option>
            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name} ({pet.species})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Appointment Type</label>
          <select name="appointmentType" value={formData.appointmentType} onChange={handleChange} required>
            <option value="">Choose a service</option>
            {APPOINTMENT_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Preferred Date</label>
            <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Preferred Time</label>
            <input type="time" name="preferredTime" value={formData.preferredTime} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label>Reason for Visit</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Please describe your pet's symptoms or reason for visit..."
          />
        </div>

        <div className="form-group">
          <label>Estimated Fee</label>
          <input type="text" value={`PHP ${estimatedFee.toLocaleString()}`} readOnly />
        </div>

        <button type="submit" className="schedule-btn" disabled={submitting}>
          {submitting ? "Scheduling..." : "Schedule Appointment"}
        </button>
      </form>

      <div className="table-section" style={{ marginTop: 24 }}>
        <h3>My Veterinary Appointments</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Pet</th>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Fee</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{petNameForId(appointment.pet_id)}</td>
                <td>{appointment.service_type}</td>
                <td>{formatDatePart(appointment.appointment_date)}</td>
                <td>{formatTimePart(appointment.appointment_date)}</td>
                <td><span className={`status-pill ${String(appointment.status || "").toLowerCase()}`}>{appointment.status}</span></td>
                <td>PHP {Number(appointment.fee || 0).toLocaleString()}</td>
                <td>
                  {appointment.status === "Pending" || appointment.status === "Cancelled" ? (
                    <button type="button" className="delete-btn" onClick={() => handleDelete(appointment.id)}>Delete</button>
                  ) : (
                    "Tracked by clinic"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && !appointments.length ? <p className="empty-state">No veterinary appointments found yet.</p> : null}
      </div>
    </section>
  );
}

export default VetAppointmentTab;
