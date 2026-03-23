import React, { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import "../../styles/CreateUserTab.css";
import "../../styles/Modal.css";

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
  });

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
      <h3>Create New User</h3>
      <button className="create-btn" onClick={() => setShowModal(true)}>+ Add User</button>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>Create User</h4>
            <form onSubmit={handleSubmit} className="create-user-form">
              <label>Name</label>
              <input
                type="text"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                required
              />

              <label>Email</label>
              <input
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                required
              />

              <label>Phone</label>
              <input
                type="text"
                value={newUser.phone}
                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
              />

              <label>Role</label>
              <select
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option value="customer">Customer</option>
                <option value="veterinary">Veterinary</option>
                <option value="receptionist">Receptionist</option>
                <option value="cashier">Cashier</option>
                <option value="administrator">Administrator</option>
              </select>

              <label>Password</label>
              <input
                type="password"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                required
              />

              <div className="modal-actions">
                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create"}
                </button>
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default CreateUserTab;
