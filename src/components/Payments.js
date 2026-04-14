import React, { useState } from 'react';
import './Payments.css';

/**
 * Payments Component
 * Displays project payment tracking with budget breakdown
 *
 * Props:
 *   - projects: Array of project objects with title, budget, etc.
 */
function Payments({ projects = [] }) {
  const [paymentData, setPaymentData] = useState({});
  const [editingPayment, setEditingPayment] = useState(null);
  const [paidAmount, setPaidAmount] = useState('');

  // Initialize payment data for projects
  const initializePaymentData = (projectId, initialPaid = 0) => {
    if (!paymentData[projectId]) {
      setPaymentData({
        ...paymentData,
        [projectId]: {
          paid: initialPaid,
          lastUpdated: new Date().toLocaleDateString(),
        },
      });
    }
  };

  // Handle updating paid amount
  const handleUpdatePaid = (projectId, budget) => {
    const paid = Math.min(parseFloat(paidAmount) || 0, budget);
    setPaymentData({
      ...paymentData,
      [projectId]: {
        paid,
        lastUpdated: new Date().toLocaleDateString(),
      },
    });
    setEditingPayment(null);
    setPaidAmount('');
  };

  // Calculate pending amount
  const getPendingAmount = (budget, projectId) => {
    const paid = paymentData[projectId]?.paid || 0;
    return Math.max(0, budget - paid);
  };

  // Sample projects if none provided
  const displayProjects = projects && projects.length > 0
    ? projects
    : [
        {
          id: 1,
          title: 'Website Redesign',
          budget: 5000,
          contact: 'John Doe',
          status: 'completed',
        },
        {
          id: 2,
          title: 'Mobile App Development',
          budget: 15000,
          contact: 'Jane Smith',
          status: 'in-progress',
        },
        {
          id: 3,
          title: 'Branding Package',
          budget: 3500,
          contact: 'Mike Johnson',
          status: 'completed',
        },
        {
          id: 4,
          title: 'E-commerce Integration',
          budget: 8000,
          contact: 'Sarah Lee',
          status: 'pending',
        },
      ];

  // Calculate totals
  const calculateTotals = () => {
    return displayProjects.reduce(
      (totals, project) => {
        const paid = paymentData[project.id]?.paid || 0;
        const pending = getPendingAmount(project.budget, project.id);
        return {
          totalBudget: totals.totalBudget + project.budget,
          totalPaid: totals.totalPaid + paid,
          totalPending: totals.totalPending + pending,
        };
      },
      { totalBudget: 0, totalPaid: 0, totalPending: 0 }
    );
  };

  const totals = calculateTotals();
  const paymentPercentage =
    totals.totalBudget > 0 ? (totals.totalPaid / totals.totalBudget) * 100 : 0;

  return (
    <div className="payments-component">
      <div className="payments-header">
        <h1>💳 Payment Tracking</h1>
        <p>Monitor project budgets and payment status</p>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card total">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <label>Total Budget</label>
            <p className="card-value">${totals.totalBudget.toLocaleString()}</p>
          </div>
        </div>

        <div className="summary-card paid">
          <div className="card-icon">✅</div>
          <div className="card-content">
            <label>Total Paid</label>
            <p className="card-value">${totals.totalPaid.toLocaleString()}</p>
            <span className="card-percentage">{paymentPercentage.toFixed(1)}% of total</span>
          </div>
        </div>

        <div className="summary-card pending">
          <div className="card-icon">⏳</div>
          <div className="card-content">
            <label>Pending</label>
            <p className="card-value">${totals.totalPending.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="overall-progress">
        <div className="progress-header">
          <span className="progress-label">Overall Payment Progress</span>
          <span className="progress-percentage">{paymentPercentage.toFixed(1)}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${paymentPercentage}%` }}
          />
        </div>
      </div>

      {/* Payments Table */}
      <div className="payments-table-container">
        <table className="payments-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Total Amount</th>
              <th>Paid</th>
              <th>Pending</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayProjects.map((project) => {
              const paid = paymentData[project.id]?.paid || 0;
              const pending = getPendingAmount(project.budget, project.id);
              const progress = (paid / project.budget) * 100;

              return (
                <tr key={project.id}>
                  <td className="project-name">
                    <div className="project-info">
                      <strong>{project.title}</strong>
                      <small>{project.contact}</small>
                    </div>
                  </td>
                  <td className="amount">${project.budget.toLocaleString()}</td>
                  <td className="paid-amount">${paid.toLocaleString()}</td>
                  <td className="pending-amount">${pending.toLocaleString()}</td>
                  <td className="progress-cell">
                    <div className="inline-progress-bar">
                      <div
                        className="inline-progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="progress-text">{progress.toFixed(0)}%</span>
                  </td>
                  <td className="actions-cell">
                    {editingPayment === project.id ? (
                      <div className="edit-form">
                        <input
                          type="number"
                          min="0"
                          max={project.budget}
                          value={paidAmount}
                          onChange={(e) => setPaidAmount(e.target.value)}
                          placeholder="Amount paid"
                          className="edit-input"
                        />
                        <button
                          className="btn-save"
                          onClick={() => handleUpdatePaid(project.id, project.budget)}
                        >
                          ✓
                        </button>
                        <button
                          className="btn-cancel"
                          onClick={() => {
                            setEditingPayment(null);
                            setPaidAmount('');
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn-edit"
                        onClick={() => {
                          setEditingPayment(project.id);
                          setPaidAmount(paid.toString());
                        }}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Payment Status Cards */}
      <div className="payment-status-section">
        <h2>Payment Status by Project</h2>
        <div className="status-cards-grid">
          {displayProjects.map((project) => {
            const paid = paymentData[project.id]?.paid || 0;
            const pending = getPendingAmount(project.budget, project.id);
            const progress = (paid / project.budget) * 100;
            const statusColor =
              progress === 100
                ? '#4CAF50'
                : progress > 50
                ? '#2196F3'
                : progress > 0
                ? '#FFC107'
                : '#F44336';

            return (
              <div key={project.id} className="status-card">
                <div className="status-card-header">
                  <h4>{project.title}</h4>
                  <span className="status-badge" style={{ backgroundColor: statusColor }}>
                    {progress === 100 ? 'Paid' : progress > 0 ? 'Partial' : 'Unpaid'}
                  </span>
                </div>

                <div className="status-card-body">
                  <div className="status-bar">
                    <div
                      className="status-bar-fill"
                      style={{ width: `${progress}%`, backgroundColor: statusColor }}
                    />
                  </div>

                  <div className="status-details">
                    <div className="status-item">
                      <label>Total Budget:</label>
                      <p>${project.budget.toLocaleString()}</p>
                    </div>
                    <div className="status-item">
                      <label>Paid:</label>
                      <p className="paid" style={{ color: statusColor }}>
                        ${paid.toLocaleString()}
                      </p>
                    </div>
                    <div className="status-item">
                      <label>Pending:</label>
                      <p className="pending">${pending.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="status-percentage">
                    <strong>{progress.toFixed(1)}%</strong>
                    <span>Complete</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment Summary Footer */}
      <div className="payment-summary">
        <div className="summary-stats">
          <div className="stat">
            <label>Projects</label>
            <value>{displayProjects.length}</value>
          </div>
          <div className="stat">
            <label>Total Budget</label>
            <value>${totals.totalBudget.toLocaleString()}</value>
          </div>
          <div className="stat">
            <label>Paid</label>
            <value>${totals.totalPaid.toLocaleString()}</value>
          </div>
          <div className="stat">
            <label>Remaining</label>
            <value>${totals.totalPending.toLocaleString()}</value>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payments;
