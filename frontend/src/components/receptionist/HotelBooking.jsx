import React, { useContext, useMemo, useState } from "react";
import { HotelContext } from "../../context/HotelContext";
import "./ReceptionistStyles.css";

const emptyBooking = {
  userId: "",
  petId: "",
  roomType: "",
  checkIn: "",
  checkOut: "",
  status: "Pending",
  specialRequests: "",
  price: 0,
};

const HotelBooking = () => {
  const {
    hotelBookings,
    pets,
    loading,
    roomOptions,
    calculateBookingPrice,
    addBooking,
    updateBooking,
    deleteBooking,
  } = useContext(HotelContext);
  const [newBooking, setNewBooking] = useState(emptyBooking);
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

  const recalculateBooking = (booking) => ({
    ...booking,
    price: calculateBookingPrice(booking.checkIn, booking.checkOut, booking.roomType),
  });

  const handleChange = (event) => {
    setNewBooking((prev) => {
      const updated = { ...prev, [event.target.name]: event.target.value };

      if (event.target.name === "userId") {
        updated.petId = "";
      }

      return recalculateBooking(updated);
    });
  };

  const handleEditChange = (event) => {
    setEditData((prev) => {
      const updated = { ...prev, [event.target.name]: event.target.value };

      if (event.target.name === "userId") {
        updated.petId = "";
      }

      return recalculateBooking(updated);
    });
  };

  const readRequestError = (requestError, fallback) => {
    const validationErrors = requestError.response?.data?.errors;
    const firstValidationError = validationErrors
      ? Object.values(validationErrors)[0]?.[0]
      : null;

    return firstValidationError || requestError.response?.data?.message || fallback;
  };

  const handleCreateBooking = async () => {
    setError("");

    try {
      await addBooking(newBooking);
      setNewBooking(emptyBooking);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to create hotel booking."));
    }
  };

  const startEdit = (booking) => {
    setEditingId(booking.id);
    setEditData({
      ...booking,
      roomType: booking.roomType || booking.room,
      price: Number(booking.price || 0),
    });
  };

  const saveEdit = async () => {
    setError("");

    try {
      await updateBooking(editData);
      setEditingId(null);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to update booking."));
    }
  };

  const handleDeleteBooking = async (id) => {
    setError("");

    try {
      await deleteBooking(id);
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to delete booking."));
    }
  };

  const updateStatus = async (booking, newStatus) => {
    setError("");

    try {
      await updateBooking({ ...booking, status: newStatus });
    } catch (requestError) {
      setError(readRequestError(requestError, "Failed to update booking status."));
    }
  };

  return (
    <div className="hotel-booking">
      <div className="section-header-row">
        <div>
          <h3>Hotel Booking</h3>
          <p>Create, review, and update pet hotel reservations.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{hotelBookings.length} active records</span>
        </div>
      </div>
      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p>Loading hotel bookings...</p> : null}

      <div className="form-section">
        <h3>Create New Booking</h3>
        <div className="form-grid">
          <select name="userId" value={newBooking.userId} onChange={handleChange}>
            <option value="">Select Customer</option>
            {customerOptions.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          <select name="petId" value={newBooking.petId} onChange={handleChange} disabled={!newBooking.userId}>
            <option value="">Select Pet</option>
            {petOptionsForUser(newBooking.userId).map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name} ({pet.species})
              </option>
            ))}
          </select>
          <select name="roomType" value={newBooking.roomType} onChange={handleChange}>
            <option value="">Select Room Type</option>
            {roomOptions.map((room) => (
              <option key={room.value} value={room.value}>
                {room.label}
              </option>
            ))}
          </select>
          <input type="date" name="checkIn" value={newBooking.checkIn} onChange={handleChange} />
          <input type="date" name="checkOut" value={newBooking.checkOut} onChange={handleChange} />
          <textarea
            name="specialRequests"
            placeholder="Special requests"
            value={newBooking.specialRequests}
            onChange={handleChange}
          />
          <input type="number" name="price" placeholder="Price (PHP)" value={newBooking.price} readOnly />
          <select name="status" value={newBooking.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button className="create-btn" onClick={handleCreateBooking}>Create Booking</button>
        </div>
      </div>

      <div className="table-section">
        <h3>Current Bookings</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Customer</th><th>Pet</th><th>Type</th>
              <th>Check-In</th><th>Check-Out</th><th>Room</th>
              <th>Status</th><th>Price</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {hotelBookings.length === 0 ? (
              <tr>
                <td colSpan="10" className="empty-state">No hotel bookings recorded yet.</td>
              </tr>
            ) : hotelBookings.map((booking) => (
              <tr key={booking.id}>
                {editingId === booking.id ? (
                  <>
                    <td>{booking.id}</td>
                    <td>
                      <select name="userId" value={editData.userId} onChange={handleEditChange}>
                        <option value="">Select Customer</option>
                        {customerOptions.map((customer) => (
                          <option key={customer.id} value={customer.id}>
                            {customer.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select name="petId" value={editData.petId} onChange={handleEditChange}>
                        <option value="">Select Pet</option>
                        {petOptionsForUser(editData.userId).map((pet) => (
                          <option key={pet.id} value={pet.id}>
                            {pet.name} ({pet.species})
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{pets.find((pet) => Number(pet.id) === Number(editData.petId))?.species ?? "-"}</td>
                    <td><input type="date" name="checkIn" value={editData.checkIn} onChange={handleEditChange} /></td>
                    <td><input type="date" name="checkOut" value={editData.checkOut} onChange={handleEditChange} /></td>
                    <td>
                      <select name="roomType" value={editData.roomType} onChange={handleEditChange}>
                        <option value="">Select Room Type</option>
                        {roomOptions.map((room) => (
                          <option key={room.value} value={room.value}>
                            {room.value}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select name="status" value={editData.status} onChange={handleEditChange}>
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
                    <td>{booking.id}</td><td>{booking.customer}</td><td>{booking.petName}</td><td>{booking.petType}</td>
                    <td>{booking.checkIn}</td><td>{booking.checkOut}</td><td>{booking.roomType}</td>
                    <td><span className={`status-pill ${String(booking.status || "").toLowerCase()}`}>{booking.status}</span></td>
                    <td>PHP {Number(booking.price || 0).toLocaleString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => startEdit(booking)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDeleteBooking(booking.id)}>Delete</button>
                        {booking.status === "Pending" && (
                          <button className="create-btn" onClick={() => updateStatus(booking, "Confirmed")}>Approve</button>
                        )}
                        {booking.status === "Confirmed" && (
                          <button className="manage-btn" onClick={() => updateStatus(booking, "Completed")}>Complete</button>
                        )}
                      </div>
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

export default HotelBooking;
