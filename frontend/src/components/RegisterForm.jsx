import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterForm.css";
import { LoginContext } from "../context/LoginContext";

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
    agreedToTerms: false,
  });
  const { register } = useContext(LoginContext);
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.agreedToTerms) {
      setErrorMessage("You must agree to the Terms & Conditions.");
      return;
    }

    setIsSubmitting(true);

    const result = await register({
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      password: formData.password,
      password_confirmation: formData.password_confirmation,
    });

    setIsSubmitting(false);

    if (result.success) {
      navigate(result.redirectPath);
    } else {
      setErrorMessage(result.error || "Registration failed.");
    }
  };

  return (
    <div className="auth-page">
      <div className="register-container auth-card">
        <div className="auth-card-header">
          <p className="auth-eyebrow">Pawesome Retreat Inc.</p>
          <h2>Create Customer Account</h2>
          <p className="auth-subtitle">
            Register as a customer to manage pets, book hotel stays, and schedule veterinary services online.
          </p>
        </div>

        <form onSubmit={handleSubmit} autoComplete="off" className="auth-form">
          {errorMessage && <div className="form-alert error">{errorMessage}</div>}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="register-first-name">First Name</label>
              <input
                id="register-first-name"
                type="text"
                placeholder="Enter your first name"
                value={formData.first_name}
                onChange={(e) => handleChange("first_name", e.target.value)}
                autoComplete="given-name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-last-name">Last Name</label>
              <input
                id="register-last-name"
                type="text"
                placeholder="Enter your last name"
                value={formData.last_name}
                onChange={(e) => handleChange("last_name", e.target.value)}
                autoComplete="family-name"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              autoComplete="off"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-phone">Cellphone Number</label>
            <input
              id="register-phone"
              type="tel"
              placeholder="Enter your contact number"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              autoComplete="tel"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-role">Account Type</label>
            <input id="register-role" type="text" value="Customer" readOnly />
            <small className="field-hint">Staff accounts are managed by the administrator.</small>
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Password</label>
            <div className="password-input-group">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a secure password"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="toggle-btn inline-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-confirm-password">Confirm Password</label>
            <div className="password-input-group">
              <input
                id="register-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={formData.password_confirmation}
                onChange={(e) => handleChange("password_confirmation", e.target.value)}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="toggle-btn inline-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <label className="terms-row">
            <input
              type="checkbox"
              checked={formData.agreedToTerms}
              onChange={(e) => handleChange("agreedToTerms", e.target.checked)}
              required
            />
            <span>I agree to the Terms & Conditions.</span>
          </label>

          <button type="submit" className="register-btn" disabled={isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>

          <button
            type="button"
            className="login-btn secondary-action"
            onClick={() => navigate("/login")}
            disabled={isSubmitting}
          >
            Back to Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterForm;
