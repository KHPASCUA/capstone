import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Header */}
      <header className="landing-header">
        <div className="header-content">
          <div className="brand-section">
            <div className="brand-logo">🐾</div>
            <h1 className="brand-title">Pawesome Retreat Inc.</h1>
          </div>
          <nav className="header-nav">
            <button 
              type="button" 
              className="nav-link"
              onClick={() => navigate("/login")}
            >
              <span className="nav-icon">🔑</span>
              Login
            </button>
            <button 
              type="button" 
              className="nav-link primary"
              onClick={() => navigate("/register")}
            >
              <span className="nav-icon">✨</span>
              Get Started
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-icon">⭐</span>
              Premium Pet Care Services
            </div>
            <h2 className="hero-title">Your Pet's Home Away From Home</h2>
            <p className="hero-description">
              From luxury boarding to veterinary care, we provide everything
              your furry friends need for a comfortable and happy stay.
            </p>
            <div className="hero-features">
              <div className="feature-item">
                <span className="feature-icon">🏨</span>
                <span className="feature-text">Veterinary Care</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🏨</span>
                <span className="feature-text">Luxury Boarding</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✂️</span>
                <span className="feature-text">Grooming Services</span>
              </div>
            </div>
            <div className="hero-buttons">
              <button
                type="button"
                className="cta-button primary"
                onClick={() => navigate("/register")}
              >
                <span className="btn-icon">🐾</span>
                Create Account
              </button>
              <button
                type="button"
                className="cta-button secondary"
                onClick={() => navigate("/login")}
              >
                <span className="btn-icon">🔑</span>
                Sign In
              </button>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="image-container">
              <img 
                src={process.env.PUBLIC_URL + "/pets-hero.png"} 
                alt="Happy Dog and Cat" 
                className="hero-img"
              />
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h3 className="section-title">Our Services</h3>
          <p className="section-subtitle">Comprehensive care for your beloved pets</p>
        </div>
        
        <div className="services-grid">
          <div className="service-card" onClick={() => navigate("/register")}>
            <div className="service-icon">🏨</div>
            <h4 className="service-title">Veterinary Care</h4>
            <p className="service-description">
              Professional medical care and health monitoring
            </p>
            <div className="service-action">
              <span className="action-text">Book Appointment</span>
              <span className="action-arrow">→</span>
            </div>
          </div>
          
          <div className="service-card" onClick={() => navigate("/register")}>
            <div className="service-icon">🏨</div>
            <h4 className="service-title">Pet Hotel</h4>
            <p className="service-description">
              Luxury boarding with personalized attention
            </p>
            <div className="service-action">
              <span className="action-text">Make Reservation</span>
              <span className="action-arrow">→</span>
            </div>
          </div>
          
          <div className="service-card" onClick={() => navigate("/register")}>
            <div className="service-icon">✂️</div>
            <h4 className="service-title">Grooming</h4>
            <p className="service-description">
              Professional grooming and spa treatments
            </p>
            <div className="service-action">
              <span className="action-text">Schedule Grooming</span>
              <span className="action-arrow">→</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="footer-cta">
        <div className="cta-content">
          <h3 className="cta-title">Ready to Get Started?</h3>
          <p className="cta-description">
            Join thousands of pet owners who trust us with their furry family members
          </p>
          <div className="cta-buttons">
            <button
              type="button"
              className="cta-button large primary"
              onClick={() => navigate("/register")}
            >
              <span className="btn-icon">🐾</span>
              Create Your Account
            </button>
            <button
              type="button"
              className="cta-button large outline"
              onClick={() => navigate("/login")}
            >
              <span className="btn-icon">🔑</span>
              Sign In to Existing Account
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;