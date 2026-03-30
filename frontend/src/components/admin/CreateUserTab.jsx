import React, { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import "../../styles/CreateUserTab.css";
import "../../styles/Modal.css";
import "../../styles/RbacShell.css";

const roleOptions = [
  { value: "customer", label: "Customer" },
  { value: "veterinary", label: "Veterinary" },
  { value: "receptionist", label: "Receptionist" },
  { value: "cashier", label: "Cashier" },
  { value: "administrator", label: "Administrator" },
];

function CreateUserTab() {
  const { addUser } = useContext(UserContext);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    phone: "",
    role: "customer",
    password: "",
    confirm: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addUser(newUser);
      setShowModal(false);
      setNewUser({
        name: "",
        email: "",
        phone: "",
        role: "customer",
        password: "",
        confirm: "",
      });
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      alert("Create user failed: " + (firstValidationError || error.response?.data?.message || "Unknown error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="dashboard-section">
      <div className="section-header">
        <div>
          <h3>Create New User</h3>
          <p>Provision an account with proper role access.</p>
        </div>
        <button className="add-btn" onClick={() => setShowModal(true)}>+ Add User</button>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content wide">
            <div className="modal-header">
              <h4>Create User</h4>
              <button className="close-btn subtle" onClick={() => setShowModal(false)} aria-label="Close">×</button>
            </div>
            <form onSubmit={handleSubmit} className="create-user-form grid-two-col">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Role</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  {roleOptions.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group full">
                <label>Password</label>
                <div className="pass-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    required
                  />
                </div>
                <p className="hint">Use at least 8 characters with upper, lower, number.</p>
              </div>

              <div className="form-group full">
                <label>Confirm Password</label>
                <div className="pass-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newUser.confirm}
                    onChange={(e) => setNewUser({ ...newUser, confirm: e.target.value })}
                    required
                  />
                </div>
                {newUser.confirm && newUser.confirm !== newUser.password && (
                  <p className="hint error">Passwords do not match.</p>
                )}
              </div>

              <div className="pass-toggle">
                <button
                  type="button"
                  className="ghost-btn subtle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide passwords" : "Show passwords"}
                </button>
              </div>

              <div className="modal-actions full">
                <button
                  type="submit"
                  className="primary-btn"
                  disabled={isSubmitting || !newUser.password || newUser.password !== newUser.confirm}
                >
                  {isSubmitting ? "Creating..." : "Create Account"}
                </button>
                <button type="button" className="ghost-btn" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default CreateUserTab;
