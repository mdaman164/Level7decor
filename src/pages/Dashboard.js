import React from 'react';
import '../styles/Pages.css';

/**
 * Dashboard Page
 * Displays project overview and statistics
 */
function Dashboard() {
  const stats = [
    { label: 'Total Projects', value: '24', icon: '📊' },
    { label: 'In Progress', value: '8', icon: '⚙️' },
    { label: 'Completed', value: '16', icon: '✅' },
    { label: 'Total Revenue', value: '$125K', icon: '💰' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="page-subtitle">Project Overview & Statistics</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="content-section">
        <h2>Recent Projects</h2>
        <div className="empty-state">
          <p>📋 No recent projects to display</p>
          <small>Create a new quotation to get started</small>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
