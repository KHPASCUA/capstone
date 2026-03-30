import React, { useContext, useState } from "react";
import { VeterinaryContext } from "../../context/VeterinaryContext";
import "../../styles/CustomerProfilesTab.css";

function CustomerProfilesTab() {
  const { customers = [], medicalHistory = [], updateCustomer, deleteCustomer } = useContext(VeterinaryContext);

  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", contact: "", pets: "", vaccination: "", specialNotes: "" });

  function handleEditCustomer(customer) {
    setEditCustomer(customer);
    setEditForm({
      name: customer.name,
      contact: customer.contact,
      pets: (customer.pets || []).map(p => p.name).join(", "),
      vaccination: customer.vaccination || "",
      specialNotes: customer.specialNotes || ""
    });
  }

  async function handleEditSubmit(e) {
    e.preventDefault();
    try {
      await updateCustomer(editCustomer.id, {
        ...editCustomer,
        name: editForm.name,
        email: editCustomer.email,
        contact: editForm.contact,
        vaccination: editForm.vaccination,
        specialNotes: editForm.specialNotes,
        pets: editForm.pets.split(",").map(p => ({ name: p.trim() })).filter((pet) => pet.name)
      });
      setEditCustomer(null);
    } catch (error) {
      alert("Update customer failed: " + (error.response?.data?.message || "Unknown error"));
    }
  }

  async function handleDeleteCustomer(id) {
    if (!window.confirm("Delete this customer?")) {
      return;
    }

    try {
      await deleteCustomer(id);
    } catch (error) {
      alert("Delete customer failed: " + (error.response?.data?.message || "Unknown error"));
    }
  }

  function handleViewProfile(customer) {
    setViewCustomer(customer);
  }

  return (
    <section className="dashboard-section" id="customers-section">
      <div className="section-header-row">
        <div>
          <h3>Pet Customer Profiles</h3>
          <p>View owner records, pet details, and linked consultation history.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{customers.length} customer accounts</span>
        </div>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Owner</th><th>Pet Name</th><th>Type</th><th>Breed</th>
              <th>Age</th><th>Sex</th><th>Color</th><th>Last Visit</th><th>Next Appointment</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length > 0 ? (
              customers.map(c =>
                (c.pets || []).map((pet, idx) => (
                  <tr key={`${c.id}-${idx}`}>
                    <td>{c.id}</td>
                    <td>{c.name}</td>
                    <td>{pet.name}</td>
                    <td>{pet.type || "-"}</td>
                    <td>{pet.breed || "-"}</td>
                    <td>{pet.age || "-"}</td>
                    <td>{pet.sex || "-"}</td>
                    <td>{pet.color || "-"}</td>
                    <td>{pet.lastVisit || "-"}</td>
                    <td>{pet.nextAppointment || "-"}</td>
                    <td>
                      <button className="action-btn view-btn" onClick={() => handleViewProfile(c)}>View Profile</button>
                      <button className="action-btn edit-btn" onClick={() => handleEditCustomer(c)}>Edit</button>
                      <button className="action-btn delete-btn" onClick={() => handleDeleteCustomer(c.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )
            ) : (
              <tr><td colSpan="11" className="empty-state">No customer profiles found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ View Profile Modal */}
      {viewCustomer && (
        <div className="modal">
          <div className="modal-content">
            <h4>Customer Profile: {viewCustomer.name}</h4>
            <p><strong>Contact:</strong> {viewCustomer.contact}</p>
            <div className="profile-pet-list">
              <h5>Registered Pets</h5>
              {(viewCustomer.pets || []).map((pet) => (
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

            <h5>Medical Records</h5>
            <table>
              <thead>
                <tr>
                  <th>Pet Name</th><th>Last Visit</th><th>Diagnosis</th><th>Treatment</th>
                </tr>
              </thead>
              <tbody>
                {medicalHistory
                  .filter(m => m.owner === viewCustomer.name)
                  .map(m => (
                    <tr key={m.id}>
                      <td>{m.petName}</td>
                      <td>{m.lastVisit}</td>
                      <td>{m.diagnosis}</td>
                      <td>{m.treatment}</td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <button className="close-btn" onClick={() => setViewCustomer(null)}>Close</button>
          </div>
        </div>
      )}

      {/* ✅ Edit Modal */}
      {editCustomer && (
        <div className="modal">
          <div className="modal-content">
            <h4>Edit Customer</h4>
            <form onSubmit={handleEditSubmit}>
              <label>Name:</label>
              <input type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
              <label>Contact:</label>
              <input type="text" value={editForm.contact} onChange={e => setEditForm({ ...editForm, contact: e.target.value })} />
              <label>Pets (comma separated):</label>
              <input type="text" value={editForm.pets} onChange={e => setEditForm({ ...editForm, pets: e.target.value })} />
              <div style={{ marginTop: "10px" }}>
                <button type="submit" className="action-btn edit-btn">Save</button>
                <button type="button" className="close-btn" onClick={() => setEditCustomer(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default CustomerProfilesTab;
