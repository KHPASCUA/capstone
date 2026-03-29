import React from 'react';
import './DarkModeToggle.css';

const DarkModeToggle = ({ darkMode, onToggle }) => {
  return (
    <div className="dark-mode-container">
      <span className="dark-mode-label">
        {darkMode ? '🌙' : '☀️'}
      </span>
      <button
        className="dark-mode-toggle"
        onClick={onToggle}
        aria-label="Toggle dark mode"
        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <span className="toggle-slider"></span>
      </button>
    </div>
  );
};

export default DarkModeToggle;
