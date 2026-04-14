import React from 'react';
import './Navbar.css';

/**
 * Navbar Component
 * Navigation bar with buttons to switch between pages
 *
 * Props:
 *   - currentPage: String - Current active page ('dashboard', 'quotation', 'payments')
 *   - onPageChange: Function - Callback to change page, receives page name as parameter
 */
function Navbar({ currentPage, onPageChange }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <div className="navbar-brand">
          <h1 className="brand-title">Level7 Decor</h1>
        </div>

        {/* Navigation Buttons */}
        <div className="navbar-menu">
          <button
            className={`nav-button ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => onPageChange('dashboard')}
            title="View Dashboard"
          >
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </button>

          <button
            className={`nav-button ${currentPage === 'quotation' ? 'active' : ''}`}
            onClick={() => onPageChange('quotation')}
            title="Create Quotation"
          >
            <span className="nav-icon">📋</span>
            <span className="nav-text">Quotation</span>
          </button>

          <button
            className={`nav-button ${currentPage === 'payments' ? 'active' : ''}`}
            onClick={() => onPageChange('payments')}
            title="View Payments"
          >
            <span className="nav-icon">💳</span>
            <span className="nav-text">Payments</span>
          </button>
        </div>

        {/* Right side - optional user section */}
        <div className="navbar-right">
          <span className="user-info">Welcome</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
