import React from 'react';
import './Dashboard.css';

/**
 * Dashboard Component
 * Displays a list of projects in a card layout with CRUD actions
 *
 * Props:
 *   - projects: Array of project objects
 *   - loading: Boolean indicating if data is being loaded
 *   - onAddClick: Callback function when "Add Project" button is clicked
 *   - onEditClick: Callback function when "Edit" button is clicked (receives project id)
 *   - onDeleteClick: Callback function when "Delete" button is clicked (receives project id)
 */
const Dashboard = ({
  projects = [],
  loading = false,
  onAddClick,
  onEditClick,
  onDeleteClick,
}) => {
  // Get status badge color based on status
  const getStatusColor = (status) => {
    const statusMap = {
      pending: '#FFA500',        // Orange
      'in-progress': '#2196F3',  // Blue
      completed: '#4CAF50',      // Green
      'on-hold': '#FF9800',      // Dark Orange
      cancelled: '#F44336',      // Red
    };
    return statusMap[status?.toLowerCase()] || '#757575'; // Default gray
  };

  // Get priority badge color based on priority
  const getPriorityColor = (priority) => {
    const priorityMap = {
      low: '#4CAF50',      // Green
      medium: '#FFC107',   // Amber
      high: '#FF9800',     // Orange
      critical: '#F44336', // Red
    };
    return priorityMap[priority?.toLowerCase()] || '#757575'; // Default gray
  };

  // Render loading state
  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Project Management Dashboard</h1>
          <button className="btn btn-primary" disabled>
            Add Project
          </button>
        </div>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  // Render empty state
  if (!projects || projects.length === 0) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Project Management Dashboard</h1>
          <button className="btn btn-primary" onClick={onAddClick}>
            + Add Project
          </button>
        </div>
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h2>No Projects Yet</h2>
          <p>Get started by creating your first project</p>
          <button className="btn btn-primary" onClick={onAddClick}>
            + Create Project
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1>Project Management Dashboard</h1>
        <button className="btn btn-primary" onClick={onAddClick}>
          + Add Project
        </button>
      </div>

      {/* Stats Section */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-value">{projects.length}</div>
          <div className="stat-label">Total Projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {projects.filter((p) => p.status === 'in-progress').length}
          </div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {projects.filter((p) => p.status === 'completed').length}
          </div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            ${projects.reduce((sum, p) => sum + (p.budget || 0), 0).toLocaleString()}
          </div>
          <div className="stat-label">Total Budget</div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-container">
        <h2>Projects ({projects.length})</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              {/* Card Header */}
              <div className="card-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="card-badges">
                  <span
                    className="badge status-badge"
                    style={{ backgroundColor: getStatusColor(project.status) }}
                  >
                    {project.status || 'pending'}
                  </span>
                  <span
                    className="badge priority-badge"
                    style={{ backgroundColor: getPriorityColor(project.priority) }}
                  >
                    {project.priority || 'medium'}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="card-body">
                {/* Description */}
                <div className="project-field">
                  <label>Description</label>
                  <p className="field-value">
                    {project.description || 'No description provided'}
                  </p>
                </div>

                {/* Budget */}
                <div className="field-row">
                  <div className="project-field">
                    <label>Budget</label>
                    <p className="field-value">
                      {project.budget ? `$${project.budget.toLocaleString()}` : 'N/A'}
                    </p>
                  </div>

                  {/* Contact */}
                  <div className="project-field">
                    <label>Contact</label>
                    <p className="field-value">{project.contact || 'N/A'}</p>
                  </div>
                </div>

                {/* Due Date & Location */}
                <div className="field-row">
                  <div className="project-field">
                    <label>Due Date</label>
                    <p className="field-value">
                      {project.dueDate ? new Date(project.dueDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>

                  <div className="project-field">
                    <label>Location</label>
                    <p className="field-value">{project.location || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Card Footer with Actions */}
              <div className="card-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => onEditClick && onEditClick(project.id)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => onDeleteClick && onDeleteClick(project.id)}
                >
                  🗑️ Delete
                </button>
              </div>

              {/* Timestamps */}
              <div className="card-meta">
                {project.createdAt && (
                  <small>
                    Created: {new Date(project.createdAt).toLocaleDateString()}
                  </small>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
