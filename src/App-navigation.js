import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Quotation from './pages/Quotation';
import Payments from './pages/Payments';
import './App.css';

/**
 * App Component
 * Manages page state-based navigation without react-router
 * Uses useState to switch between Dashboard, Quotation, and Payments pages
 */
function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Render the current page based on state
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'quotation':
        return <Quotation />;
      case 'payments':
        return <Payments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      {/* Navigation Bar */}
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Page Content */}
      <main className="app-content">
        <div className="page-transition">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
