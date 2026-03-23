import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { LoginContext } from "../../context/LoginContext";
import EditProfileModal from "../modals/EditProfileModal";

const formatDatePart = (value) => {
  if (!value) {
    return "N/A";
  }

  return String(value).slice(0, 10);
};

const currency = (value) => `PHP ${Number(value || 0).toLocaleString()}`;

function UserInfoTab() {
  const { currentUser, updateCurrentUser } = useContext(LoginContext);
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    if (!currentUser?.id) {
      return;
    }

    const loadProfileData = async () => {
      setLoading(true);
      setError("");

      try {
        const [petsResponse, reservationsResponse, appointmentsResponse, billingsResponse] = await Promise.all([
          axios.get("/api/pets"),
          axios.get("/api/reservations"),
          axios.get("/api/appointments"),
          axios.get("/api/billings"),
        ]);

        const pets = (petsResponse.data ?? []).filter((pet) => Number(pet.owner_id) === Number(currentUser.id));
        const petIds = new Set(pets.map((pet) => Number(pet.id)));

        const reservations = (reservationsResponse.data ?? []).filter(
          (reservation) => Number(reservation.user_id) === Number(currentUser.id)
        );
        const appointments = (appointmentsResponse.data ?? []).filter(
          (appointment) => petIds.has(Number(appointment.pet_id))
        );
        const purchases = (billingsResponse.data ?? []).filter(
          (billing) => Number(billing.user_id) === Number(currentUser.id) && billing.billing_type === "product_sale"
        );

        setProfileData({
          name: currentUser.name,
          email: currentUser.email,
          phone: currentUser.phone || "",
          memberSince: formatDatePart(currentUser.created_at),
          pets,
          reservations,
          appointments,
          purchases,
        });
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load profile information.");
      } finally {
        setLoading(false);
      }
    };

    loadProfileData();
  }, [currentUser?.id, currentUser?.name, currentUser?.email, currentUser?.phone, currentUser?.created_at]);

  const bookingHistory = useMemo(() => {
    if (!profileData) {
      return [];
    }

    const hotelRows = profileData.reservations.map((reservation) => ({
      id: `hotel-${reservation.id}`,
      petName: reservation.pet?.name || "Unknown Pet",
      service: "Hotel Boarding",
      start: formatDatePart(reservation.check_in_date || reservation.reservation_date),
      end: formatDatePart(reservation.check_out_date),
      price: currency(reservation.price),
      status: reservation.status,
    }));

    const appointmentRows = profileData.appointments.map((appointment) => ({
      id: `appointment-${appointment.id}`,
      petName: appointment.pet?.name || "Unknown Pet",
      service: appointment.service_type || "Veterinary Service",
      start: formatDatePart(appointment.appointment_date),
      end: formatDatePart(appointment.appointment_date),
      price: currency(appointment.fee),
      status: appointment.status,
    }));

    return [...hotelRows, ...appointmentRows].sort((first, second) => second.start.localeCompare(first.start));
  }, [profileData]);

  const totalPurchases = useMemo(
    () => profileData?.purchases?.reduce((sum, purchase) => sum + Number(purchase.amount || 0), 0) || 0,
    [profileData]
  );

  const handleSaveProfile = async (updatedInfo) => {
    setSaving(true);
    setError("");

    const result = await updateCurrentUser(updatedInfo);

    if (!result.success) {
      setError(result.error);
      setSaving(false);
      return;
    }

    setProfileData((prev) => ({
      ...prev,
      name: result.user.name,
      email: result.user.email,
      phone: result.user.phone || "",
    }));
    setSaving(false);
    setShowEditModal(false);
  };

  if (!currentUser) {
    return (
      <section className="dashboard-section profile-section">
        <h3>My Profile</h3>
        <p style={{ color: "red" }}>No user profile data available.</p>
      </section>
    );
  }

  return (
    <section className="dashboard-section profile-section">
      <h3>My Profile</h3>
      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p>Loading profile information...</p> : null}

      <div className="profile-info">
        <p><strong>Full Name:</strong> {profileData?.name || currentUser.name}</p>
        <p><strong>Email:</strong> {profileData?.email || currentUser.email}</p>
        <p><strong>Phone:</strong> {profileData?.phone || "N/A"}</p>
        <p><strong>Role:</strong> {currentUser.role}</p>
        <p><strong>Member Since:</strong> {profileData?.memberSince || "N/A"}</p>
      </div>

      <div className="summary-boxes">
        <div className="summary-box">Total Bookings: <span>{bookingHistory.length}</span></div>
        <div className="summary-box">Total Purchases: <span>{currency(totalPurchases)}</span></div>
        <div className="summary-box">My Pets: <span>{profileData?.pets?.length || 0}</span></div>
      </div>

      <h4>Booking History</h4>
      <table>
        <thead>
          <tr><th>Pet Name</th><th>Service</th><th>Start</th><th>End</th><th>Price</th><th>Status</th></tr>
        </thead>
        <tbody>
          {bookingHistory.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.petName}</td>
              <td>{entry.service}</td>
              <td>{entry.start}</td>
              <td>{entry.end}</td>
              <td>{entry.price}</td>
              <td>{entry.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!loading && !bookingHistory.length ? (
        <p className="empty-state">No bookings or appointments found yet.</p>
      ) : null}

      <button className="edit-profile-btn" onClick={() => setShowEditModal(true)}>
        Edit Profile
      </button>

      {showEditModal ? (
        <EditProfileModal
          userInfo={profileData || currentUser}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveProfile}
          saving={saving}
        />
      ) : null}
    </section>
  );
}

export default UserInfoTab;
