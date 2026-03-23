import React, { useContext, useMemo, useState } from "react";
import { HotelContext } from "../../context/HotelContext";
import { GroomingContext } from "../../context/GroomingContext";
import { UserContext } from "../../context/UserContext";
import "./ReceptionistStyles.css";

const normalizeSearchValue = (value) => String(value ?? "").toLowerCase();

const sortData = (data, sortConfig) => {
  if (!sortConfig.key) {
    return data;
  }

  return [...data].sort((first, second) => {
    const firstValue = normalizeSearchValue(first[sortConfig.key]);
    const secondValue = normalizeSearchValue(second[sortConfig.key]);

    if (firstValue < secondValue) {
      return sortConfig.direction === "asc" ? -1 : 1;
    }

    if (firstValue > secondValue) {
      return sortConfig.direction === "asc" ? 1 : -1;
    }

    return 0;
  });
};

const filterData = (data, searchTerm) =>
  data.filter((item) =>
    Object.values(item).some((value) =>
      normalizeSearchValue(value).includes(normalizeSearchValue(searchTerm))
    )
  );

const ReceptionistReport = () => {
  const { hotelBookings, loading: hotelLoading } = useContext(HotelContext);
  const { groomingAppointments, loading: groomingLoading } = useContext(GroomingContext);
  const { users } = useContext(UserContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const customerProfiles = useMemo(
    () =>
      (users || [])
        .filter((user) => user.role === "Customer")
        .map((user) => ({
          ...user,
          phone: user.phone || "N/A",
          lastLogin: user.lastLogin || "Never",
        })),
    [users]
  );

  const hotelData = useMemo(
    () =>
      sortData(
        filterData(
          (hotelBookings || []).map((booking) => ({
            ...booking,
            room: booking.roomType || booking.room || "N/A",
          })),
          searchTerm
        ),
        sortConfig
      ),
    [hotelBookings, searchTerm, sortConfig]
  );

  const groomingData = useMemo(
    () => sortData(filterData(groomingAppointments || [], searchTerm), sortConfig),
    [groomingAppointments, searchTerm, sortConfig]
  );

  const customerData = useMemo(
    () => sortData(filterData(customerProfiles, searchTerm), sortConfig),
    [customerProfiles, searchTerm, sortConfig]
  );

  const hotelRevenue = hotelData.reduce((sum, booking) => sum + (Number(booking.price) || 0), 0);
  const groomingRevenue = groomingData.reduce((sum, appointment) => sum + (Number(appointment.price) || 0), 0);
  const activeHotelBookings = hotelData.filter((booking) => booking.status !== "Cancelled").length;
  const pendingGrooming = groomingData.filter((appointment) => appointment.status === "Pending").length;

  const requestSort = (key) => {
    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({ key, direction });
  };

  const renderSortLabel = (key) =>
    sortConfig.key === key ? (sortConfig.direction === "asc" ? "▲" : "▼") : "";

  return (
    <div className="receptionist-report">
      <h2>Receptionist Report</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by customer, pet, service, or status..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="report-grid">
        <div className="report-card">
          <h3>Hotel Bookings</h3>
          <p>Total: {hotelData.length}</p>
          <p>Active: {activeHotelBookings}</p>
          <p>Revenue: PHP {hotelRevenue.toLocaleString()}</p>
        </div>
        <div className="report-card">
          <h3>Grooming Appointments</h3>
          <p>Total: {groomingData.length}</p>
          <p>Pending: {pendingGrooming}</p>
          <p>Revenue: PHP {groomingRevenue.toLocaleString()}</p>
        </div>
        <div className="report-card">
          <h3>Customer Profiles</h3>
          <p>Total: {customerData.length}</p>
          <p>Source: Live user records</p>
        </div>
      </div>

      {(hotelLoading || groomingLoading) ? <p>Loading receptionist report data...</p> : null}

      <h3 style={{ marginTop: "20px" }}>Hotel Bookings</h3>
      <table className="receptionist-table">
        <thead>
          <tr>
            {["id", "customer", "petName", "petType", "checkIn", "checkOut", "room", "status", "price"].map((key) => (
              <th key={key} onClick={() => requestSort(key)} style={{ cursor: "pointer" }}>
                {key.toUpperCase()} {renderSortLabel(key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hotelData.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.customer}</td>
              <td>{booking.petName}</td>
              <td>{booking.petType}</td>
              <td>{booking.checkIn}</td>
              <td>{booking.checkOut}</td>
              <td>{booking.room}</td>
              <td>{booking.status}</td>
              <td>PHP {Number(booking.price || 0).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!hotelData.length ? <p>No hotel bookings found for the current filter.</p> : null}

      <h3 style={{ marginTop: "20px" }}>Grooming Appointments</h3>
      <table className="receptionist-table">
        <thead>
          <tr>
            {["id", "customer", "petName", "petType", "service", "date", "time", "status", "price"].map((key) => (
              <th key={key} onClick={() => requestSort(key)} style={{ cursor: "pointer" }}>
                {key.toUpperCase()} {renderSortLabel(key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groomingData.map((appointment) => (
            <tr key={appointment.id}>
              <td>{appointment.id}</td>
              <td>{appointment.customer}</td>
              <td>{appointment.petName}</td>
              <td>{appointment.petType}</td>
              <td>{appointment.service}</td>
              <td>{appointment.date}</td>
              <td>{appointment.time}</td>
              <td>{appointment.status}</td>
              <td>PHP {Number(appointment.price || 0).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!groomingData.length ? <p>No grooming appointments found for the current filter.</p> : null}

      <h3 style={{ marginTop: "20px" }}>Customer Profiles</h3>
      <table className="receptionist-table">
        <thead>
          <tr>
            {["initials", "name", "phone", "email", "role", "status", "lastLogin"].map((key) => (
              <th key={key} onClick={() => requestSort(key)} style={{ cursor: "pointer" }}>
                {key.toUpperCase()} {renderSortLabel(key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {customerData.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.initials}</td>
              <td>{customer.name}</td>
              <td>{customer.phone}</td>
              <td>{customer.email}</td>
              <td>{customer.role}</td>
              <td>{customer.status}</td>
              <td>{customer.lastLogin}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!customerData.length ? <p>No customer profiles found for the current filter.</p> : null}
    </div>
  );
};

export default ReceptionistReport;
