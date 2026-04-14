import React, { useState } from 'react';
import '../styles/Pages.css';

/**
 * Payments Page
 * Track and manage project payments
 */
function Payments() {
  const [payments] = useState([
    {
      id: 1,
      project: 'Website Redesign',
      amount: '$5,000',
      status: 'completed',
      date: '2026-04-12',
      method: 'Bank Transfer',
    },
    {
      id: 2,
      project: 'Mobile App',
      amount: '$8,500',
      status: 'pending',
      date: '2026-04-15',
      method: 'Credit Card',
    },
    {
      id: 3,
      project: 'Cloud Setup',
      amount: '$3,200',
      status: 'completed',
      date: '2026-04-11',
      method: 'PayPal',
    },
  ]);

  const getStatusColor = (status) => {
    const colors = {
      completed: '#4CAF50',
      pending: '#FFA500',
      failed: '#F44336',
    };
    return colors[status] || '#757575';
  };

  const totalAmount = payments.reduce((sum, p) => {
    const amount = parseFloat(p.amount.replace('$', '').replace(',', ''));
    return sum + amount;
  }, 0);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Payments</h1>
        <p className="page-subtitle">Track and manage project payments</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💾</div>
          <div className="stat-content">
            <p className="stat-label">Total Completed</p>
            <p className="stat-value">${totalAmount.toLocaleString()}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <p className="stat-label">Pending</p>
            <p className="stat-value">
              $
              {payments
                .filter((p) => p.status === 'pending')
                .reduce((sum, p) => {
                  const amount = parseFloat(p.amount.replace('$', '').replace(',', ''));
                  return sum + amount;
                }, 0)
                .toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="content-section">
        <div className="section-header">
          <h2>Payment History</h2>
          <button className="btn btn-primary">+ Record Payment</button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Method</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.project}</td>
                <td>{payment.amount}</td>
                <td>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(payment.status) }}
                  >
                    {payment.status}
                  </span>
                </td>
                <td>{payment.method}</td>
                <td>{payment.date}</td>
                <td>
                  <button className="btn-small">View</button>
                  <button className="btn-small btn-danger-small">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payments;
