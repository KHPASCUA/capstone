import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import "../styles/ReceptionistDashboard.css";
import "../styles/DashboardTheme.css";

const emptyCustomer = { name: "", email: "", phone: "", petName: "", petType: "Dog", password: "", confirm: "" };
const emptyBooking = { customerId: "", petId: "", roomType: "Suite", checkIn: "", checkOut: "" };
const emptyAppointment = { petId: "", time: "", vet: "Dr. Kim", status: "Pending", service: "Consultation" };

function ReceptionistDashboard() {
  const [active, setActive] = useState("Dashboard");
  const [customers, setCustomers] = useState([]);
  const [pets, setPets] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [chatbot, setChatbot] = useState([]);
  const [search, setSearch] = useState("");
  const [customerForm, setCustomerForm] = useState(emptyCustomer);
  const [bookingForm, setBookingForm] = useState(emptyBooking);
  const [appointmentForm, setAppointmentForm] = useState(emptyAppointment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { currentUser, logout } = useContext(LoginContext);
  const navigate = useNavigate();

  const tabs = [
    { key: "Dashboard", label: "Dashboard", icon: "dashboard" },
    { key: "Customers", label: "Customer Registration", icon: "customers" },
    { key: "Appointments", label: "Appointments", icon: "appointments" },
    { key: "Boarding", label: "Pet Hotel", icon: "hotel" },
    { key: "Chatbot", label: "Chatbot Bookings", icon: "chat" },
  ];

  const loadAll = async () => {
    setLoading(true);
    setError("");
    try {
      const [usersRes, petsRes, apptRes, resvRes] = await Promise.all([
        axios.get("/api/users"),
        axios.get("/api/pets"),
        axios.get("/api/appointments"),
        axios.get("/api/reservations"),
      ]);
      setCustomers(usersRes.data.filter((u) => (u.role || "").toLowerCase() === "customer"));
      setPets(petsRes.data);
      setAppointments(apptRes.data);
      setReservations(resvRes.data);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const filteredCustomers = () =>
    customers.filter(
      (c) =>
        c.name?.toLowerCase().includes(search.toLowerCase()) ||
        c.email?.toLowerCase().includes(search.toLowerCase()) ||
        c.phone?.toLowerCase().includes(search.toLowerCase())
    );

  const createCustomer = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (customerForm.password !== customerForm.confirm) {
        setError("Passwords do not match.");
        return;
      }
      const userRes = await axios.post("/api/users", {
        name: customerForm.name,
        email: customerForm.email,
        phone: customerForm.phone,
        password: customerForm.password,
        role: "customer",
      });
      const newUser = userRes.data;
      await axios.post("/api/pets", {
        name: customerForm.petName || "Pet",
        species: customerForm.petType,
        owner_id: newUser.id,
      });
      await loadAll();
      setCustomerForm(emptyCustomer);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to create customer");
    }
  };

  const createReservation = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("/api/reservations", {
        user_id: Number(bookingForm.customerId),
        pet_id: Number(bookingForm.petId),
        check_in_date: bookingForm.checkIn,
        check_out_date: bookingForm.checkOut,
        room_type: bookingForm.roomType || "Suite",
        status: "pending",
      });
      await loadAll();
      setBookingForm(emptyBooking);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to create reservation");
    }
  };

  const createAppointment = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("/api/appointments", {
        pet_id: Number(appointmentForm.petId),
        appointment_date: appointmentForm.time,
        service_type: appointmentForm.service,
        status: appointmentForm.status,
        veterinarian: appointmentForm.vet,
      });
      await loadAll();
      setAppointmentForm(emptyAppointment);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to create appointment");
    }
  };

  const approveChatbot = (id) => {
    setChatbot((prev) => prev.map((c) => (c.id === id ? { ...c, status: "Approved" } : c)));
  };

  const stats = {
    appointmentsToday: appointments.length,
    pendingBookings: appointments.filter((a) => a.status === "Pending").length,
    boardingReservations: reservations.length,
    availableKennels: 12,
  };

  const renderMain = () => {
    switch (active) {
      case "Dashboard":
        return (
          <>
            <div className="stats-grid">
              <div className="stat-card"><div className="stat-info"><h3>{stats.appointmentsToday}</h3><p>Today&apos;s appointments</p></div></div>
              <div className="stat-card"><div className="stat-info"><h3>{stats.pendingBookings}</h3><p>Pending bookings</p></div></div>
              <div className="stat-card"><div className="stat-info"><h3>{stats.boardingReservations}</h3><p>Boarding reservations</p></div></div>
              <div className="stat-card"><div className="stat-info"><h3>{stats.availableKennels}</h3><p>Available kennels</p></div></div>
            </div>
            <div className="section-card">
              <div className="section-header"><h2>Today&apos;s appointments</h2></div>
              <div className="table-container">
                <table className="data-table">
                  <thead><tr><th>Customer</th><th>Pet</th><th>Time</th><th>Status</th></tr></thead>
                  <tbody>
                    {appointments.map((a) => (
                      <tr key={a.id}>
                        <td>{a.pet?.owner?.name || "-"}</td>
                        <td>{a.pet?.name || "-"}</td>
                        <td>{a.appointment_date}</td>
                        <td>{a.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case "Customers":
        return (
          <>
            <div className="content-header">
              <h1>Customer Registration</h1>
              <p>Register new customers and their pets.</p>
            </div>
            <form className="booking-card" onSubmit={createCustomer}>
              <div className="form-row two-col">
                <div><label>Customer Name</label><input name="name" value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} required /></div>
                <div><label>Email</label><input type="email" name="email" value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} required /></div>
                <div><label>Phone</label><input name="phone" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} /></div>
                <div><label>Pet Name</label><input name="petName" value={customerForm.petName} onChange={(e) => setCustomerForm({ ...customerForm, petName: e.target.value })} /></div>
                <div><label>Pet Type</label><select name="petType" value={customerForm.petType} onChange={(e) => setCustomerForm({ ...customerForm, petType: e.target.value })}><option>Dog</option><option>Cat</option><option>Bird</option><option>Other</option></select></div>
                <div><label>Password</label><input type="password" name="password" value={customerForm.password} onChange={(e) => setCustomerForm({ ...customerForm, password: e.target.value })} required /></div>
                <div><label>Confirm Password</label><input type="password" name="confirm" value={customerForm.confirm} onChange={(e) => setCustomerForm({ ...customerForm, confirm: e.target.value })} required /></div>
              </div>
              <button className="primary-btn" type="submit">Save Customer &amp; Pet</button>
            </form>

            <div className="section-card">
              <div className="section-header">
                <h2>Customer Profiles</h2>
                <input className="search-input" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div className="table-container">
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Pets</th><th>Total Bookings</th><th>Last Visit</th></tr></thead>
                  <tbody>
                    {filteredCustomers().map((p) => (
                      <tr key={p.id}>
                        <td>{p.id}</td><td>{p.name}</td><td>{p.email}</td><td>{p.phone}</td><td>{Array.isArray(p.pets) ? p.pets.join(", ") : p.pets}</td><td>{p.total}</td><td>{p.lastLogin || p.lastVisit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case "Appointments":
        return (
          <>
            <div className="content-header">
              <h1>Appointment Scheduling</h1>
              <p>Create, confirm, and reschedule appointments.</p>
            </div>
            <form className="booking-card" onSubmit={createAppointment}>
              <div className="form-row two-col">
                <div><label>Pet</label><select name="petId" value={appointmentForm.petId} onChange={(e) => setAppointmentForm({ ...appointmentForm, petId: e.target.value })} required><option value="">Select pet</option>{pets.map((p) => (<option key={p.id} value={p.id}>{p.name} - {p.owner?.name}</option>))}</select></div>
                <div><label>Date &amp; Time</label><input type="datetime-local" name="time" value={appointmentForm.time} onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })} required /></div>
                <div><label>Service</label><select name="service" value={appointmentForm.service} onChange={(e) => setAppointmentForm({ ...appointmentForm, service: e.target.value })}><option>Consultation</option><option>Vaccination</option><option>Grooming</option><option>Follow-up</option></select></div>
                <div><label>Status</label><select name="status" value={appointmentForm.status} onChange={(e) => setAppointmentForm({ ...appointmentForm, status: e.target.value })}><option>Pending</option><option>Confirmed</option><option>Rescheduled</option><option>Cancelled</option></select></div>
                <div><label>Veterinarian</label><input name="vet" value={appointmentForm.vet} onChange={(e) => setAppointmentForm({ ...appointmentForm, vet: e.target.value })} /></div>
              </div>
              <button className="primary-btn" type="submit">Save Appointment</button>
            </form>

            <div className="section-card">
              <div className="section-header"><h2>Upcoming appointments</h2></div>
              <div className="table-container">
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Pet</th><th>Owner</th><th>Service</th><th>Schedule</th><th>Status</th></tr></thead>
                  <tbody>
                    {appointments.map((a) => (
                      <tr key={a.id}>
                        <td>{a.id}</td><td>{a.pet?.name || "-"}</td><td>{a.pet?.owner?.name || "-"}</td><td>{a.service_type || a.service}</td><td>{a.appointment_date}</td><td>{a.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case "Boarding":
        return (
          <>
            <div className="content-header">
              <h1>Pet Hotel Reservations</h1>
              <p>Create reservations, check availability, and manage check-in/out.</p>
            </div>
            <form className="booking-card" onSubmit={createReservation}>
              <div className="form-row two-col">
                <div><label>Customer</label><select name="customerId" value={bookingForm.customerId} onChange={(e) => setBookingForm({ ...bookingForm, customerId: e.target.value })} required><option value="">Select customer</option>{customers.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}</select></div>
                <div><label>Pet</label><select name="petId" value={bookingForm.petId} onChange={(e) => setBookingForm({ ...bookingForm, petId: e.target.value })} required><option value="">Select pet</option>{pets.map((p) => (<option key={p.id} value={p.id}>{p.name} - {p.owner?.name}</option>))}</select></div>
                <div><label>Check-in</label><input type="date" name="checkIn" value={bookingForm.checkIn} onChange={(e) => setBookingForm({ ...bookingForm, checkIn: e.target.value })} required /></div>
                <div><label>Check-out</label><input type="date" name="checkOut" value={bookingForm.checkOut} onChange={(e) => setBookingForm({ ...bookingForm, checkOut: e.target.value })} required /></div>
                <div><label>Room Type</label><input name="roomType" value={bookingForm.roomType} onChange={(e) => setBookingForm({ ...bookingForm, roomType: e.target.value })} /></div>
              </div>
              <div className="top-actions">
                <button className="primary-btn" type="submit">Create Reservation</button>
                <button className="ghost-btn subtle" type="button">Check availability</button>
              </div>
            </form>

            <div className="section-card">
              <div className="section-header"><h2>Boarding reservations</h2></div>
              <div className="table-container">
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Customer</th><th>Pet</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Status</th></tr></thead>
                  <tbody>
                    {reservations.map((b) => (
                      <tr key={b.id}>
                        <td>{b.id}</td><td>{b.user?.name || "-"}</td><td>{b.pet?.name || "-"}</td><td>{b.room_type || b.room}</td><td>{b.check_in_date}</td><td>{b.check_out_date}</td><td>{b.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case "Chatbot":
        return (
          <>
            <div className="content-header">
              <h1>Chatbot Bookings</h1>
              <p>Review and approve reservations submitted via chatbot.</p>
            </div>
            <div className="section-card">
              <div className="table-container">
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Customer</th><th>Pet</th><th>Service</th><th>Schedule</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {chatbot.map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td><td>{c.customer}</td><td>{c.pet}</td><td>{c.service}</td><td>{c.time || `${c.checkIn} - ${c.checkOut}`}</td><td>{c.status}</td>
                        <td>
                          <div className="table-actions">
                            <button className="action-btn-sm secondary" onClick={() => approveChatbot(c.id)}>Approve</button>
                            <button className="action-btn-sm">View</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="reception-frame">
      <aside className="reception-sidebar">
        <div className="logo-stack">
          <div className="logo-mark" aria-hidden />
          <div className="logo-text">Powesome</div>
        </div>
        <ul className="reception-nav">
          {tabs.map((t) => (
            <li
              key={t.key}
              className={active === t.key ? "active" : ""}
              onClick={() => setActive(t.key)}
              title={t.label}
            >
              <span className={`nav-icon icon-${t.icon}`} aria-hidden />
              <span className="nav-label">{t.label}</span>
            </li>
          ))}
        </ul>
        <button className="logout-btn full-width" onClick={handleLogout}>Logout</button>
      </aside>

      <div className="reception-main">
        <header className="reception-topbar">
          <div>
            <h1>Good morning, {currentUser?.name || "Receptionist"}</h1>
            <p>Here&apos;s your dashboard overview.</p>
          </div>
          <div className="top-actions">
            <button className="add-btn">+ New Booking</button>
            <div className="icon-bubble" aria-label="notifications">!</div>
            <div className="profile-chip">
              <div className="profile-avatar">{(currentUser?.name || "R").charAt(0)}</div>
              <div>
                <strong>{currentUser?.name || "Receptionist"}</strong>
                <span>{currentUser?.role || "Receptionist"}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="reception-scroll">
          {loading && <p>Loading...</p>}
          {error && <p className="hint error">{error}</p>}
          {renderMain()}
        </div>
      </div>
    </div>
  );
}

export default ReceptionistDashboard;
