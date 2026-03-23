import React, { useContext, useMemo, useState } from "react";
import { HotelContext } from "../../context/HotelContext";
import { LoginContext } from "../../context/LoginContext";

function BookHotelTab() {
  const { currentUser } = useContext(LoginContext);
  const { customerPetsForUser, roomOptions, calculateBookingPrice, addBooking } = useContext(HotelContext);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    petId: "",
    roomType: "",
    checkIn: "",
    checkOut: "",
    specialRequests: "",
  });

  const pets = useMemo(
    () => customerPetsForUser(currentUser?.id),
    [customerPetsForUser, currentUser?.id]
  );

  const estimatedPrice = calculateBookingPrice(formData.checkIn, formData.checkOut, formData.roomType);

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setSubmitting(true);

    try {
      await addBooking({
        userId: currentUser?.id,
        petId: formData.petId,
        roomType: formData.roomType,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        specialRequests: formData.specialRequests,
        status: "Pending",
        price: estimatedPrice,
      });

      setFormData({
        petId: "",
        roomType: "",
        checkIn: "",
        checkOut: "",
        specialRequests: "",
      });
      setMessage("Hotel booking submitted successfully.");
    } catch (requestError) {
      const validationErrors = requestError.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      setError(firstValidationError || requestError.response?.data?.message || "Failed to submit hotel booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="dashboard-section book-hotel-section">
      <div className="section-header-row">
        <div>
          <h3>Book Hotel Room</h3>
          <p>Reserve boarding space for your pet and review your estimated stay cost before submission.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">Estimated: PHP {estimatedPrice.toLocaleString()}</span>
        </div>
      </div>
      {message ? <p className="success-message">{message}</p> : null}
      {error ? <p className="error-message">{error}</p> : null}
      <form className="book-hotel-form" onSubmit={handleSubmit}>
        <div className="form-row">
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
            <label>Room Type</label>
            <select name="roomType" value={formData.roomType} onChange={handleChange} required>
              <option value="">Choose a room</option>
              {roomOptions.map((room) => (
                <option key={room.value} value={room.value}>
                  {room.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Check-In Date</label>
            <input type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Check-Out Date</label>
            <input type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label>Special Requests</label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            placeholder="Any special needs or requests for your pet..."
          />
        </div>

        <div className="form-group">
          <label>Estimated Price</label>
          <input type="text" value={`PHP ${estimatedPrice.toLocaleString()}`} readOnly />
        </div>

        <button type="submit" className="book-now-btn" disabled={submitting}>
          {submitting ? "Submitting..." : "Book Now"}
        </button>
      </form>
    </section>
  );
}

export default BookHotelTab;
