import React, { useState } from 'react';
import '../styles/Pages.css';

/**
 * Quotation Page
 * Create and manage quotations for projects
 */
function Quotation() {
  const [quotations] = useState([
    {
      id: 1,
      client: 'ABC Corp',
      amount: '$5,000',
      status: 'pending',
      date: '2026-04-10',
    },
    {
      id: 2,
      client: 'XYZ Ltd',
      amount: '$8,500',
      status: 'approved',
      date: '2026-04-08',
    },
    {
      id: 3,
      client: 'Tech Innovations',
      amount: '$12,000',
      status: 'rejected',
      date: '2026-04-05',
    },
  ]);

  const getStatusColor = (status) => {
    const colors = {
      pending: '#FFA500',
      approved: '#4CAF50',
      rejected: '#F44336',
    };
    return colors[status] || '#757575';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Quotation</h1>
        <p className="page-subtitle">Create and manage project quotations</p>
      </div>

      <div className="content-section">
        <div className="section-header">
          <h2>All Quotations</h2>
          <button className="btn btn-primary">+ Create Quotation</button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Client</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((quote) => (
              <tr key={quote.id}>
                <td>{quote.client}</td>
                <td>{quote.amount}</td>
                <td>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(quote.status) }}
                  >
                    {quote.status}
                  </span>
                </td>
                <td>{quote.date}</td>
                <td>
                  <button className="btn-small">Edit</button>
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

export default Quotation;
