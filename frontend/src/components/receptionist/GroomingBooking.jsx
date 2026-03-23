import React, { useContext, useMemo, useState } from "react";
import { GroomingContext } from "../../context/GroomingContext";
import "./ReceptionistStyles.css";

const emptyAppointment = {
  userId: "",
  petId: "",
  service: "",
  date: "",
  time: "",
  status: "Pending",
  price: 0,
  notes: "",
};

const GroomingBooking = () => {
  const {
    groomingAppointments,
    pets,
    loading,
    groomingServices,
    addAppointment,
    updateAppointment,
    deleteAppointment,
  } = useContext(GroomingContext);
  const [newAppointment, setNewAppointment] = useState(emptyAppointment);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [error, setError] = useState("");

  const customerOptions = useMemo(() => {
    const customers = new Map();

    pets.forEach((pet) => {
      if (pet.owner?.id && !customers.has(pet.owner.id)) {
        customers.set(pet.owner.id, pet.owner);
      }
    });

    return Array.from(customers.values());
  }, [pets]);

  const petOptionsForUser = (userId) =>
    pets.filter((pet) => Number(pet.owner_id) === Number(userId));

  const priceForService = (serviceName) =>
    groomingServices.find((service) => service.value === serviceName)?.price ?? 0;

  const readRequestError = (requestError, fallback) => {
    const validationErrors = requestError.response?.data?.errors;
    const firstValidationError = validationErrors
      ? Object.values(validationErrors)[0]?.[0]
      : null;

    return firstValidationError || requestError.response?.data?.message || fallback;
  };

  const updateFormState = (setter, event) => {
    setter((prev) => {
      const updated = { ...prev, [event.target.name]: event.target.value };

      if (event.target.name === "userId") {
        updated.petId = "";
      }

      if (event.target.name === "service") {
        updated.price = priceForService(event.target.value);
      }

      return updated;
    });
  };

  const handleCreateAppointment = async () => {
    setError("");

    try {
      await addAppointment(newAppointment);
      setNewAppointment(emptyAppointment);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to create grooming appointment."));
    }
  };

  const startEdit = (appointment) => {
    setEditingId(appointment.id);
    setEditData(appointment);
  };

  const saveEdit = async () => {
    setError("");

    try {
      await updateAppointment(editData);
      setEditingId(null);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to update grooming appointment."));
    }
  };

  const handleDeleteAppointment = async (id) => {
    setError("");

    try {
      await deleteAppointment(id);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to delete grooming appointment."));
    }
  };

  const updateStatus = async (appointment, newStatus) => {
    setError("");

    try {
      await updateAppointment({ ...appointment, status: newStatus });
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to update grooming status."));
    }
  };

  return (
    <div className="grooming-booking">
      <h2>Grooming Booking</h2>
      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p>Loading grooming bookings...</p> : null}

      <div className="form-section">
        <h3>Create New Appointment</h3>
        <div className="form-grid">
          <select name="userId" value={newAppointment.userId} onChange={(event) => updateFormState(setNewAppointment, event)}>
            <option value="">Select Customer</option>
            {customerOptions.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          <select
            name="petId"
            value={newAppointment.petId}
            onChange={(event) => updateFormState(setNewAppointment, event)}
            disabled={!newAppointment.userId}
          >
            <option value="">Select Pet</option>
            {petOptionsForUser(newAppointment.userId).map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name} ({pet.species})
              </option>
            ))}
          </select>
          <select name="service" value={newAppointment.service} onChange={(event) => updateFormState(setNewAppointment, event)}>
            <option value="">Select Service</option>
            {groomingServices.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
          <input type="date" name="date" value={newAppointment.date} onChange={(event) => updateFormState(setNewAppointment, event)} />
          <input type="time" name="time" value={newAppointment.time} onChange={(event) => updateFormState(setNewAppointment, event)} />
          <textarea
            name="notes"
            placeholder="Optional grooming notes"
            value={newAppointment.notes}
            onChange={(event) => updateFormState(setNewAppointment, event)}
          />
          <input type="number" name="price" placeholder="Price (PHP)" value={newAppointment.price} readOnly />
          <select name="status" value={newAppointment.status} onChange={(event) => updateFormState(setNewAppointment, event)}>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button className="create-btn" onClick={handleCreateAppointment}>Create Appointment</button>
        </div>
      </div>

      <div className="table-section">
        <h3>Current Appointments</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Customer</th><th>Pet</th><th>Type</th>
              <th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Price</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {groomingAppointments.map((appointment) => (
              <tr key={appointment.id}>
                {editingId === appointment.id ? (
                  <>
                    <td>{appointment.id}</td>
                    <td>
                      <select name="userId" value={editData.userId} onChange={(event) => updateFormState(setEditData, event)}>
                        <option value="">Select Customer</option>
                        {customerOptions.map((customer) => (
                          <option key={customer.id} value={customer.id}>
                            {customer.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select name="petId" value={editData.petId} onChange={(event) => updateFormState(setEditData, event)}>
                        <option value="">Select Pet</option>
                        {petOptionsForUser(editData.userId).map((pet) => (
                          <option key={pet.id} value={pet.id}>
                            {pet.name} ({pet.species})
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{pets.find((pet) => Number(pet.id) === Number(editData.petId))?.species ?? "-"}</td>
                    <td>
                      <select name="service" value={editData.service} onChange={(event) => updateFormState(setEditData, event)}>
                        <option value="">Select Service</option>
                        {groomingServices.map((service) => (
                          <option key={service.value} value={service.value}>
                            {service.value}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td><input type="date" name="date" value={editData.date} onChange={(event) => updateFormState(setEditData, event)} /></td>
                    <td><input type="time" name="time" value={editData.time} onChange={(event) => updateFormState(setEditData, event)} /></td>
                    <td>
                      <select name="status" value={editData.status} onChange={(event) => updateFormState(setEditData, event)}>
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td><input type="number" name="price" value={editData.price} readOnly /></td>
                    <td>
                      <button onClick={saveEdit}>Save</button>
                      <button onClick={() => setEditingId(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{appointment.id}</td>
                    <td>{appointment.customer}</td>
                    <td>{appointment.petName}</td>
                    <td>{appointment.petType}</td>
                    <td>{appointment.service}</td>
                    <td>{appointment.date}</td>
                    <td>{appointment.time}</td>
                    <td>{appointment.status}</td>
                    <td>PHP {Number(appointment.price || 0).toLocaleString()}</td>
                    <td>
                      <button onClick={() => startEdit(appointment)}>Edit</button>
                      <button onClick={() => handleDeleteAppointment(appointment.id)}>Delete</button>
                      {appointment.status === "Pending" && (
                        <button onClick={() => updateStatus(appointment, "Confirmed")}>Approve</button>
                      )}
                      {appointment.status === "Confirmed" && (
                        <button onClick={() => updateStatus(appointment, "Completed")}>Complete</button>
                      )}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GroomingBooking;
