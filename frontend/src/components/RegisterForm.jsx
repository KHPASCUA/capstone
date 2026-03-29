import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterForm.css";
import { LoginContext } from "../context/LoginContext";

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
    agreedToTerms: false,
    showTerms: false,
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
    setSuccessMessage("");

    if (!formData.agreedToTerms) {
      setErrorMessage("You must accept the Terms and Conditions to create an account.");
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
      setSuccessMessage("Account created successfully! Redirecting...");
      setTimeout(() => {
        navigate(result.redirectPath);
      }, 2000);
    } else {
      setErrorMessage(result.error || "Registration failed.");
    }
  };

  const toggleTerms = () => {
    setFormData((prev) => ({
      ...prev,
      showTerms: !prev.showTerms,
    }));
  };

  return (
    <div className="auth-page">
      <div className="register-container auth-card">
        <div className="auth-card-header">
          <div className="auth-logo">
            <div className="logo-icon">🐾</div>
            <p className="auth-eyebrow">Pawesome Retreat Inc.</p>
          </div>
          <h2>Create Customer Account</h2>
          <p className="auth-subtitle">
            Register as a customer to manage pets, book hotel stays, and schedule veterinary services online.
          </p>
        </div>

        <form onSubmit={handleSubmit} autoComplete="off" className="auth-form">
          {successMessage && <div className="form-alert success">{successMessage}</div>}
          {errorMessage && <div className="form-alert error">{errorMessage}</div>}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="register-first-name">
                <span className="field-icon">👤</span>
                First Name
              </label>
              <input
                id="register-first-name"
                type="text"
                placeholder="Enter your first name"
                value={formData.first_name}
                onChange={(e) => handleChange("first_name", e.target.value)}
                autoComplete="given-name"
                required
                className="auth-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-last-name">
                <span className="field-icon">👤</span>
                Last Name
              </label>
              <input
                id="register-last-name"
                type="text"
                placeholder="Enter your last name"
                value={formData.last_name}
                onChange={(e) => handleChange("last_name", e.target.value)}
                autoComplete="family-name"
                required
                className="auth-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-email">
              <span className="field-icon">📧</span>
              Email Address
            </label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              autoComplete="off"
              required
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-phone">
              <span className="field-icon">📱</span>
              Cellphone Number
            </label>
            <input
              id="register-phone"
              type="tel"
              placeholder="Enter your contact number"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              autoComplete="tel"
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-role">
              <span className="field-icon">🏷️</span>
              Account Type
            </label>
            <input 
              id="register-role" 
              type="text" 
              value="Customer" 
              readOnly 
              className="auth-input readonly-input"
            />
            <small className="field-hint">Staff accounts are managed by administrator.</small>
          </div>

          <div className="form-group">
            <label htmlFor="register-password">
              <span className="field-icon">🔒</span>
              Password
            </label>
            <div className="password-input-group">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a secure password"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                autoComplete="new-password"
                required
                className="auth-input"
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isSubmitting}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-confirm-password">
              <span className="field-icon">🔒</span>
              Confirm Password
            </label>
            <div className="password-input-group">
              <input
                id="register-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={formData.password_confirmation}
                onChange={(e) => handleChange("password_confirmation", e.target.value)}
                autoComplete="new-password"
                required
                className="auth-input"
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={isSubmitting}
              >
                {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <div className="terms-container">
            <div className="terms-header">
            <div className="terms-toggle">
              <h4>Terms and Conditions</h4>
              <button 
                type="button" 
                className="terms-toggle-btn"
                onClick={toggleTerms}
              >
                <span className="toggle-icon">{formData.showTerms ? '📕' : '📋'}</span>
                <span className="toggle-text">{formData.showTerms ? 'Hide Terms' : 'Show Terms'}</span>
                <span className="toggle-arrow">{formData.showTerms ? '▲' : '▼'}</span>
              </button>
            </div>
            {!formData.showTerms && (
              <p className="terms-subtitle">Please read and accept our terms to continue</p>
            )}
          </div>
            
            {formData.showTerms && (
              <div className="terms-content">
                <div className="terms-section">
                  <h5>1. Acceptance of Terms</h5>
                  <p>By accessing and using Pawesome Retreat Inc. web-based system, you agree to comply with and be bound by these Terms and Conditions. If you do not agree, Please do not use the system.</p>
                </div>

                <div className="terms-section">
                  <h5>2. Description of Services</h5>
                  <p>The system provides users with:</p>
                  <ul>
                    <li>Online reservation for veterinary and pet hotel services</li>
                    <li>Chatbot assistance for inquiries and support</li>
                    <li>Management of booking information and pet records</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>3. User Responsibilities</h5>
                  <p>Users agree to:</p>
                  <ul>
                    <li>Provide accurate and complete information during registration and booking</li>
                    <li>Use system only for lawful purposes</li>
                    <li>Maintain confidentiality of their login credentials</li>
                    <li>Avoid misuse, hacking, or unauthorized access to system</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>4. Booking and Reservation Policy</h5>
                  <ul>
                    <li>Reservations are subject to availability and confirmation</li>
                    <li>Users must provide correct pet and owner details</li>
                    <li>Late arrivals or cancellations may be subject to fees or rescheduling policies</li>
                    <li>Pawesome Retreat Inc. reserves the right to refuse or cancel bookings if necessary</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>5. Payment Terms</h5>
                  <ul>
                    <li>Payments must be made through approved methods within system</li>
                    <li>All fees must be settled before service confirmation unless stated otherwise</li>
                    <li>Refunds, if applicable, will follow company's refund policy</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>6. Chatbot Usage</h5>
                  <ul>
                    <li>The chatbot is designed to assist with general inquiries and booking support</li>
                    <li>Responses may not always be accurate or final; users are encouraged to verify important details with staff</li>
                    <li>Misuse of chatbot (e.g., spam, offensive language) is strictly prohibited</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>7. Data Privacy and Security</h5>
                  <ul>
                    <li>User data will be collected, stored, and processed in accordance with data protection laws</li>
                    <li>Personal and pet information will be used solely for service-related purposes</li>
                    <li>The system implements security measures but does not guarantee absolute protection from cyber threats</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>8. Limitation of Liability</h5>
                  <p>Pawesome Retreat Inc. shall not be held liable for:</p>
                  <ul>
                    <li>System downtime or technical issues</li>
                    <li>Incorrect information provided by users</li>
                    <li>Loss or damage caused by factors beyond control</li>
                  </ul>
                </div>

                <div className="terms-section">
                  <h5>9. Intellectual Property</h5>
                  <p>All content, system design, and features are property of Pawesome Retreat Inc.</p>
                  <p>Unauthorized reproduction or distribution is prohibited.</p>
                </div>

                <div className="terms-section">
                  <h5>10. System Availability</h5>
                  <p>The system may undergo maintenance or updates without prior notice.</p>
                  <p>Temporary interruptions may occur.</p>
                </div>

                <div className="terms-section">
                  <h5>11. Termination of Access</h5>
                  <p>The company reserves the right to suspend or terminate user access for violations of these terms.</p>
                </div>

                <div className="terms-section">
                  <h5>12. Amendments</h5>
                  <p>These Terms and Conditions may be updated at any time.</p>
                  <p>Continued use of the system implies acceptance of any changes.</p>
                </div>

                <div className="terms-section">
                  <h5>13. Governing Law</h5>
                  <p>These Terms and Conditions are governed by laws of Philippines.</p>
                </div>
              </div>
            )}

            <div className="terms-actions">
              <label className="terms-checkbox-row">
                <input
                  type="checkbox"
                  checked={formData.agreedToTerms}
                  onChange={(e) => handleChange("agreedToTerms", e.target.checked)}
                  required
                  className="terms-checkbox"
                />
                <span className="checkbox-text">
                  I have read, understood, and agree to the Terms and Conditions
                </span>
              </label>
              
              <div className="terms-buttons">
                <button
                  type="button"
                  className="terms-btn secondary"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <span className="btn-icon">📄</span>
                  Download Full Terms
                </button>
                <button
                  type="button"
                  className="terms-btn primary"
                  onClick={() => alert('Please contact our support team for a printable version of our Terms and Conditions.')}
                >
                  <span className="btn-icon">📧</span>
                  Contact Support
                </button>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="register-btn primary-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="btn-content">
                  <span className="spinner"></span>
                  Creating Account...
                </span>
              ) : (
                <span className="btn-content">
                  <span className="btn-icon">✨</span>
                  Create Account
                </span>
              )}
            </button>

            <button
              type="button"
              className="login-btn secondary-btn"
              onClick={() => navigate("/login")}
              disabled={isSubmitting}
            >
              <span className="btn-content">
                <span className="btn-icon">🔙</span>
                Back to Sign In
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterForm;
