import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const response = await axios.post("/api/forgot-password", {
        email: email.trim(),
      });

      if (response.data.success) {
        setSuccessMessage("Password reset instructions have been sent to your email!");
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        setErrorMessage(response.data.message || "Failed to send password reset email.");
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      setErrorMessage("Network error: " + (error?.message || "Unknown"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="forgot-password-container auth-card">
        <div className="auth-card-header">
          <div className="auth-logo">
            <div className="logo-icon">🔐</div>
            <p className="auth-eyebrow">Pawesome Retreat Inc.</p>
          </div>
          <h2>Forgot Password</h2>
          <p className="auth-subtitle">
            Enter your email address and we'll send you instructions to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {errorMessage && (
            <div className="alert error">
              <span className="alert-icon">⚠️</span>
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="alert success">
              <span className="alert-icon">✅</span>
              {successMessage}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">
              <span className="label-icon">📧</span>
              Email Address
            </label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="submit-btn primary-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="btn-content">
                  <span className="spinner"></span>
                  Sending...
                </span>
              ) : (
                <span className="btn-content">
                  <span className="btn-icon">📧</span>
                  Send Reset Instructions
                </span>
              )}
            </button>

            <button
              type="button"
              className="back-btn secondary-btn"
              onClick={handleBackToLogin}
              disabled={isSubmitting}
            >
              <span className="btn-content">
                <span className="btn-icon">🔑</span>
                Back to Login
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
