import React, { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import "../../styles/UsersTab.css";
import "../../styles/Modal.css";
import "../../styles/RbacShell.css";

const rolesList = ["Administrator", "Veterinary", "Receptionist", "Cashier", "Customer"];
const statusList = ["Active", "Inactive"];

function UsersTab({ searchTermProp, onSearchChange, showFilters = true }) {
  const { users = [], updateUser, deleteUser } = useContext(UserContext);
  const [searchTermLocal, setSearchTermLocal] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const searchTerm = (searchTermProp ?? searchTermLocal) || "";
  const handleSearchChange = (value) => {
    if (onSearchChange) {
      onSearchChange(value);
    }
    if (searchTermProp === undefined) {
      setSearchTermLocal(value);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === "All Roles" || user.role === roleFilter;
    const matchesStatus = statusFilter === "All Status" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleSave = async () => {
    if (!editingUser) {
      return;
    }

    setIsSaving(true);

    try {
      await updateUser(editingUser);
      setEditingUser(null);
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      alert("Update user failed: " + (firstValidationError || error.response?.data?.message || "Unknown error"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingUser) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteUser(deletingUser.id);
      setDeletingUser(null);
    } catch (error) {
      alert("Delete user failed: " + (error.response?.data?.message || "Unknown error"));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="dashboard-section">
      <div className="section-header-row">
        <div>
          <h3>User Management</h3>
          <p>Manage system users, roles, and account access.</p>
        </div>
        <div className="section-header-meta">
          <span className="summary-chip">{filteredUsers.length} visible users</span>
        </div>
      </div>

      {showFilters && (
        <div className="user-filters">
          <input
            type="text"
            placeholder="Search by name, email, or role..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
            <option>All Roles</option>
            <option>Administrator</option>
            <option>Veterinary</option>
            <option>Receptionist</option>
            <option>Cashier</option>
            <option>Customer</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      )}

      <table className="user-table">
        <thead>
          <tr>
            <th>User</th><th>Email</th><th>Phone</th><th>Role</th>
            <th>Status</th><th>Last Login</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.initials || "?"} | {user.name || "Unknown"}</td>
                <td>{user.email || "N/A"}</td>
                <td>{user.phone || "N/A"}</td>
                <td><span className="role-pill">{user.role || "N/A"}</span></td>
                <td><span className={`status-pill ${(user.status || "unknown").toLowerCase()}`}>{user.status || "N/A"}</span></td>
                <td>{user.lastLogin || "Never"}</td>
                <td>
                  <div className="action-buttons">
                    <button className="edit-btn" onClick={() => setEditingUser({ ...user })}>Edit</button>
                    <button className="delete-btn" onClick={() => setDeletingUser(user)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="empty-state">No users found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {editingUser && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h4>Edit User</h4>
              <button className="close-btn" onClick={() => setEditingUser(null)}>×</button>
            </div>
            <div className="grid-two-col">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={editingUser.name || ""}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={editingUser.email || ""}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  value={editingUser.phone || ""}
                  onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select
                  value={editingUser.role || "Customer"}
                  onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                >
                  {rolesList.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={editingUser.status || "Active"}
                  onChange={(e) => setEditingUser({ ...editingUser, status: e.target.value })}
                >
                  {statusList.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="primary-btn" onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Saving..." : "Save"}
              </button>
              <button className="ghost-btn" onClick={() => setEditingUser(null)} disabled={isSaving}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {deletingUser && (
        <div className="modal">
          <div className="modal-content">
            <h4>Confirm Delete</h4>
            <p>Are you sure you want to delete <strong>{deletingUser.name || "this user"}</strong>?</p>
            <div className="modal-actions">
              <button onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
              <button onClick={() => setDeletingUser(null)} disabled={isDeleting}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default UsersTab;
