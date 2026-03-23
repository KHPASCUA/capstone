import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginForm.css";
import { LoginContext } from "../context/LoginContext";

function LoginForm() {
  const { login } = useContext(LoginContext);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const result = await login(email.trim(), password);

      if (result.success) {
        navigate(result.redirectPath);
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

  return (
    <div className="auth-page">
      <div className="login-container auth-card">
        <div className="auth-card-header">
          <p className="auth-eyebrow">Pawesome Retreat Inc.</p>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">
            Sign in to continue managing appointments, reservations, records, and services.
          </p>
        </div>

        <form onSubmit={handleLogin} autoComplete="on" className="auth-form">
          {errorMessage && <div className="form-alert error">{errorMessage}</div>}

          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <div className="field-label-row">
              <label htmlFor="login-password">Password</label>
            </div>
            <div className="password-input-group">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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

          <button type="submit" className="login-btn" disabled={isSubmitting}>
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>
          <button
            type="button"
            className="register-btn secondary-action"
            onClick={handleRegister}
            disabled={isSubmitting}
          >
            Create Customer Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
