import React, { useState } from 'react';
import './Quotation.css';

/**
 * Quotation Component
 * Displays project quotations with details and print functionality
 *
 * Props:
 *   - projects: Array of project objects with title, budget, contact, etc.
 */
function Quotation({ projects = [] }) {
  const [selectedQuotation, setSelectedQuotation] = useState(null);

  // Handle print quotation
  const handlePrintQuotation = (quotation) => {
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Quotation - ${quotation.title}</title>
          <style>
            body {
              font-family: 'Segoe UI', Arial, sans-serif;
              padding: 40px;
              background: white;
              color: #333;
            }
            .quotation-header {
              text-align: center;
              border-bottom: 3px solid #667eea;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .company-name {
              font-size: 24px;
              font-weight: 700;
              color: #667eea;
              margin-bottom: 5px;
            }
            .quotation-title {
              font-size: 18px;
              color: #666;
            }
            .detail-section {
              margin-bottom: 25px;
            }
            .section-title {
              font-size: 14px;
              font-weight: 700;
              text-transform: uppercase;
              color: #667eea;
              margin-bottom: 10px;
              border-bottom: 2px solid #f0f0f0;
              padding-bottom: 8px;
            }
            .detail-row {
              display: flex;
              justify-content: space-between;
              padding: 10px 0;
              border-bottom: 1px solid #f0f0f0;
            }
            .detail-label {
              font-weight: 600;
              color: #666;
            }
            .detail-value {
              color: #333;
              text-align: right;
            }
            .budget-total {
              font-size: 18px;
              font-weight: 700;
              color: #667eea;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 2px solid #667eea;
              text-align: center;
              color: #666;
              font-size: 12px;
            }
            .print-footer {
              margin-top: 40px;
              text-align: center;
              color: #999;
              font-size: 11px;
            }
            @media print {
              body {
                padding: 20px;
              }
              .print-footer {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="quotation-header">
            <div class="company-name">Level7 Decor</div>
            <div class="quotation-title">Project Quotation</div>
          </div>

          <div class="detail-section">
            <div class="section-title">Project Information</div>
            <div class="detail-row">
              <span class="detail-label">Project Name:</span>
              <span class="detail-value">${quotation.title || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Description:</span>
              <span class="detail-value">${quotation.description || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Status:</span>
              <span class="detail-value">${quotation.status || 'Pending'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Priority:</span>
              <span class="detail-value">${quotation.priority || 'Medium'}</span>
            </div>
          </div>

          <div class="detail-section">
            <div class="section-title">Contact Information</div>
            <div class="detail-row">
              <span class="detail-label">Contact Person:</span>
              <span class="detail-value">${quotation.contact || 'N/A'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Location:</span>
              <span class="detail-value">${quotation.location || 'N/A'}</span>
            </div>
            ${quotation.dueDate ? `
            <div class="detail-row">
              <span class="detail-label">Due Date:</span>
              <span class="detail-value">${new Date(quotation.dueDate).toLocaleDateString()}</span>
            </div>
            ` : ''}
          </div>

          <div class="detail-section">
            <div class="section-title">Budget</div>
            <div class="detail-row">
              <span class="detail-label">Total Amount:</span>
              <span class="detail-value budget-total">$${quotation.budget ? quotation.budget.toLocaleString() : '0'}</span>
            </div>
          </div>

          <div class="footer">
            <p>This quotation is valid for 30 days from the date of issue.</p>
            <p>Thank you for choosing Level7 Decor!</p>
          </div>

          <div class="print-footer">
            <p>Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  };

  // Sample projects if none provided
  const displayProjects = projects && projects.length > 0
    ? projects
    : [
        {
          id: 1,
          title: 'Website Redesign',
          description: 'Complete website redesign with modern UI/UX',
          budget: 5000,
          status: 'pending',
          priority: 'high',
          contact: 'John Doe',
          location: 'Remote',
          dueDate: '2026-05-31',
        },
        {
          id: 2,
          title: 'Mobile App Development',
          description: 'iOS and Android mobile application',
          budget: 15000,
          status: 'in-progress',
          priority: 'high',
          contact: 'Jane Smith',
          location: 'New York',
          dueDate: '2026-08-31',
        },
      ];

  return (
    <div className="quotation-component">
      <div className="quotation-header">
        <h1>📋 Project Quotations</h1>
        <p>View and print quotations for your projects</p>
      </div>

      {displayProjects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📄</div>
          <h2>No Quotations Available</h2>
          <p>No projects to display</p>
        </div>
      ) : (
        <div className="quotation-list">
          {displayProjects.map((project) => (
            <div key={project.id} className="quotation-card">
              <div className="quotation-card-header">
                <div className="quotation-title">
                  <h3>{project.title}</h3>
                  <p className="quotation-description">{project.description}</p>
                </div>
                <div className="quotation-status">
                  <span
                    className="status-badge"
                    style={{
                      backgroundColor:
                        project.status === 'pending'
                          ? '#FFA500'
                          : project.status === 'in-progress'
                          ? '#2196F3'
                          : project.status === 'completed'
                          ? '#4CAF50'
                          : '#757575',
                    }}
                  >
                    {project.status || 'pending'}
                  </span>
                </div>
              </div>

              <div className="quotation-details">
                <div className="detail-group">
                  <div className="detail-item">
                    <label>Budget</label>
                    <p className="budget-amount">${project.budget ? project.budget.toLocaleString() : '0'}</p>
                  </div>

                  <div className="detail-item">
                    <label>Contact</label>
                    <p>{project.contact || 'N/A'}</p>
                  </div>

                  <div className="detail-item">
                    <label>Location</label>
                    <p>{project.location || 'N/A'}</p>
                  </div>

                  <div className="detail-item">
                    <label>Priority</label>
                    <p>
                      <span
                        className="priority-badge"
                        style={{
                          backgroundColor:
                            project.priority === 'low'
                              ? '#4CAF50'
                              : project.priority === 'medium'
                              ? '#FFC107'
                              : project.priority === 'high'
                              ? '#FF9800'
                              : '#F44336',
                        }}
                      >
                        {project.priority || 'medium'}
                      </span>
                    </p>
                  </div>

                  {project.dueDate && (
                    <div className="detail-item">
                      <label>Due Date</label>
                      <p>{new Date(project.dueDate).toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="quotation-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => handlePrintQuotation(project)}
                >
                  🖨️ Print Quotation
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedQuotation(selectedQuotation === project.id ? null : project.id)}
                >
                  {selectedQuotation === project.id ? '▼ Hide Details' : '▶ Show Details'}
                </button>
              </div>

              {selectedQuotation === project.id && (
                <div className="quotation-full-details">
                  <h4>Full Project Details</h4>
                  <div className="details-grid">
                    <div className="detail-row">
                      <span className="label">Project Title:</span>
                      <span className="value">{project.title}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Description:</span>
                      <span className="value">{project.description}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Budget:</span>
                      <span className="value">${project.budget ? project.budget.toLocaleString() : '0'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Status:</span>
                      <span className="value">{project.status}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Priority:</span>
                      <span className="value">{project.priority}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Contact:</span>
                      <span className="value">{project.contact}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Location:</span>
                      <span className="value">{project.location}</span>
                    </div>
                    {project.dueDate && (
                      <div className="detail-row">
                        <span className="label">Due Date:</span>
                        <span className="value">{new Date(project.dueDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    {project.createdAt && (
                      <div className="detail-row">
                        <span className="label">Created:</span>
                        <span className="value">{new Date(project.createdAt).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Quotation;
