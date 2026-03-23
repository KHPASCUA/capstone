import React, { useContext, useMemo } from "react";
import { UserContext } from "../../context/UserContext";
import { HotelContext } from "../../context/HotelContext";
import { InventoryContext } from "../../context/InventoryContext";
import { SalesContext } from "../../context/SalesContext";
import { GroomingContext } from "../../context/GroomingContext";
import { VeterinaryContext } from "../../context/VeterinaryContext";
import { LoginContext } from "../../context/LoginContext";
import "../../styles/AdminOverview.css";

const isToday = (value) => {
  if (!value) return false;

  const date = new Date(value);
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
};

function OverviewTab() {
  const { users = [] } = useContext(UserContext) || {};
  const { hotelBookings = [] } = useContext(HotelContext) || {};
  const { inventory = [] } = useContext(InventoryContext) || {};
  const { sales = [] } = useContext(SalesContext) || {};
  const { groomingAppointments = [] } = useContext(GroomingContext) || {};
  const { appointments = [], medicalHistory = [] } = useContext(VeterinaryContext) || {};
  const { loginHistory = [] } = useContext(LoginContext) || {};

  const userStats = useMemo(() => {
    const countRole = (role) => users.filter((user) => user.role === role).length;

    return {
      total: users.length,
      customers: countRole("Customer"),
      staff: users.filter((user) => user.role !== "Customer").length,
    };
  }, [users]);

  const operationsStats = useMemo(() => {
    const todayAppointments = appointments.filter((item) => isToday(item.date));
    const activeReservations = hotelBookings.filter((item) =>
      ["Pending", "Confirmed"].includes(item.status)
    );
    const pendingGrooming = groomingAppointments.filter((item) =>
      ["Pending", "Confirmed"].includes(item.status)
    );

    return {
      todayAppointments: todayAppointments.length,
      activeReservations: activeReservations.length,
      pendingGrooming: pendingGrooming.length,
      medicalRecords: medicalHistory.length,
    };
  }, [appointments, hotelBookings, groomingAppointments, medicalHistory]);

  const revenueStats = useMemo(() => {
    const todaySales = sales.filter((sale) => isToday(sale.billing_date || sale.date));
    const todayRevenue = todaySales.reduce(
      (sum, sale) => sum + Number(sale.amount || sale.total || 0),
      0
    );
    const totalRevenue = sales.reduce(
      (sum, sale) => sum + Number(sale.amount || sale.total || 0),
      0
    );

    return {
      todayRevenue,
      totalRevenue,
      totalSales: sales.length,
    };
  }, [sales]);

  const inventoryAlerts = useMemo(() => {
    const lowStock = inventory.filter(
      (item) => Number(item.stock || 0) > 0 && Number(item.stock || 0) <= Number(item.minStock || 0)
    );
    const outOfStock = inventory.filter((item) => Number(item.stock || 0) === 0);

    return { lowStock, outOfStock };
  }, [inventory]);

  const quickAlerts = useMemo(
    () =>
      [
        inventoryAlerts.lowStock.length
          ? `${inventoryAlerts.lowStock.length} product(s) need restocking`
          : null,
        inventoryAlerts.outOfStock.length
          ? `${inventoryAlerts.outOfStock.length} product(s) are out of stock`
          : null,
        hotelBookings.filter((item) => item.status === "Pending").length
          ? `${hotelBookings.filter((item) => item.status === "Pending").length} hotel booking(s) are pending review`
          : null,
        appointments.filter((item) => item.status === "Pending").length
          ? `${appointments.filter((item) => item.status === "Pending").length} appointment(s) are pending confirmation`
          : null,
      ].filter(Boolean),
    [inventoryAlerts, hotelBookings, appointments]
  );

  const recentLogins = useMemo(() => loginHistory.slice(0, 5), [loginHistory]);

  return (
    <section className="dashboard-section admin-overview-section">
      <div className="section-header-row">
        <div>
          <h3>System Overview</h3>
          <p>Monitor users, operations, revenue, and inventory from one admin summary panel.</p>
        </div>
        <div className="summary-chip">Admin Command Center</div>
      </div>

      <div className="overview-grid">
        <article className="overview-card overview-card-primary">
          <span className="overview-label">Total Users</span>
          <strong>{userStats.total}</strong>
          <p>{userStats.customers} customers and {userStats.staff} staff accounts currently registered.</p>
        </article>

        <article className="overview-card">
          <span className="overview-label">Today&apos;s Appointments</span>
          <strong>{operationsStats.todayAppointments}</strong>
          <p>Veterinary appointments scheduled for today.</p>
        </article>

        <article className="overview-card">
          <span className="overview-label">Active Hotel Bookings</span>
          <strong>{operationsStats.activeReservations}</strong>
          <p>Reservations currently pending or confirmed.</p>
        </article>

        <article className="overview-card">
          <span className="overview-label">Today&apos;s Sales</span>
          <strong>PHP {revenueStats.todayRevenue.toLocaleString()}</strong>
          <p>Revenue recorded from POS transactions today.</p>
        </article>
      </div>

      <div className="overview-panels">
        <div className="overview-panel">
          <h4>Operational Snapshot</h4>
          <div className="overview-stat-list">
            <div>
              <span>Pending Grooming</span>
              <strong>{operationsStats.pendingGrooming}</strong>
            </div>
            <div>
              <span>Medical Records</span>
              <strong>{operationsStats.medicalRecords}</strong>
            </div>
            <div>
              <span>Total Sales</span>
              <strong>{revenueStats.totalSales}</strong>
            </div>
            <div>
              <span>Total Revenue</span>
              <strong>PHP {revenueStats.totalRevenue.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        <div className="overview-panel">
          <h4>Alerts Requiring Attention</h4>
          {quickAlerts.length === 0 ? (
            <div className="empty-state">No active admin alerts right now.</div>
          ) : (
            <ul className="overview-alert-list">
              {quickAlerts.map((alert) => (
                <li key={alert}>{alert}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="overview-panels">
        <div className="overview-panel">
          <h4>Low Stock Watchlist</h4>
          <table className="overview-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Stock</th>
                <th>Minimum</th>
              </tr>
            </thead>
            <tbody>
              {inventoryAlerts.lowStock.length === 0 ? (
                <tr>
                  <td colSpan="3" className="empty-state">No low-stock products found.</td>
                </tr>
              ) : (
                inventoryAlerts.lowStock.slice(0, 5).map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.stock}</td>
                    <td>{item.minStock}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="overview-panel">
          <h4>Recent Login Activity</h4>
          <table className="overview-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentLogins.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty-state">No recent login activity found.</td>
                </tr>
              ) : (
                recentLogins.map((event) => (
                  <tr key={event.id}>
                    <td>{event.user}</td>
                    <td>{event.role}</td>
                    <td>{event.status}</td>
                    <td>{event.time}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default OverviewTab;
