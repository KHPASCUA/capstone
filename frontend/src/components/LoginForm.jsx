import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginForm.css";
import { LoginContext } from "../context/LoginContext";

function LoginForm() {
  const { login } = useContext(LoginContext);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const result = await login(email.trim(), password);

      if (result.success) {
        setSuccessMessage("Login successful! Redirecting...");
        setTimeout(() => {
          navigate(result.redirectPath);
        }, 1500);
      } else {
        setErrorMessage(result.error || "Unable to sign in with those credentials.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("Network error: " + (error?.message || "Unknown"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegister = () => {
    navigate("/register");
  };

  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };

  return (
    <div className="auth-page">
      <div className="login-container auth-card">
        <div className="auth-card-header">
          <div className="auth-logo">
            <div className="logo-icon">🐾</div>
            <p className="auth-eyebrow">Pawesome Retreat Inc.</p>
          </div>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">
            Sign in to continue managing appointments, reservations, records, and services.
          </p>
        </div>

        <form onSubmit={handleLogin} autoComplete="on" className="auth-form">
          {successMessage && <div className="form-alert success">{successMessage}</div>}
          {errorMessage && <div className="form-alert error">{errorMessage}</div>}

          <div className="form-group">
            <label htmlFor="login-email">
              <span className="field-icon">📧</span>
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">
              <span className="field-icon">🔒</span>
              Password
            </label>
            <div className="password-input-group">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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

          <div className="form-actions">
            <button type="submit" className="login-btn primary-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="btn-content">
                  <span className="spinner"></span>
                  Signing In...
                </span>
              ) : (
                <span className="btn-content">
                  <span className="btn-icon">🔑</span>
                  Sign In
                </span>
              )}
            </button>
            
            <button
              type="button"
              className="register-btn secondary-btn"
              onClick={handleRegister}
              disabled={isSubmitting}
            >
              <span className="btn-content">
                <span className="btn-icon">👤</span>
                Create Customer Account
              </span>
            </button>
            <button
              type="button"
              className="forgot-password-btn"
              onClick={handleForgotPassword}
              disabled={isSubmitting}
            >
              <span className="btn-content">
                <span className="btn-icon">🔐</span>
                Forgot Password?
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
