import React, { useState, useEffect } from 'react';
import './ProjectForm.css';

/**
 * ProjectForm Component
 * Reusable form for adding and editing projects
 *
 * Props:
 *   - project: Project object to edit (null for adding new)
 *   - onSubmit: Callback function when form is submitted
 *   - onCancel: Callback function when form is cancelled
 *   - isLoading: Boolean indicating if form is being submitted
 */
const ProjectForm = ({ project = null, onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    status: 'pending',
    priority: 'medium',
    contact: '',
    dueDate: '',
    location: '',
  });

  const [errors, setErrors] = useState({});

  // Initialize form with project data if editing
  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        budget: project.budget || '',
        status: project.status || 'pending',
        priority: project.priority || 'medium',
        contact: project.contact || '',
        dueDate: project.dueDate || '',
        location: project.location || '',
      });
    }
  }, [project]);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (formData.title.trim().length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    if (formData.budget !== '' && isNaN(formData.budget)) {
      newErrors.budget = 'Budget must be a number';
    }

    if (formData.budget !== '' && parseFloat(formData.budget) < 0) {
      newErrors.budget = 'Budget must be positive';
    }

    if (formData.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(formData.dueDate)) {
      newErrors.dueDate = 'Date must be in YYYY-MM-DD format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Convert empty strings to null for optional fields
    const submitData = {
      ...formData,
      budget: formData.budget === '' ? null : parseFloat(formData.budget),
    };

    onSubmit(submitData);
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{project ? 'Edit Project' : 'Add New Project'}</h2>
        <button
          type="button"
          className="form-close"
          onClick={onCancel}
          disabled={isLoading}
          aria-label="Close form"
        >
          ✕
        </button>
      </div>

      <div className="form-body">
        {/* Title Field */}
        <div className="form-group">
          <label htmlFor="title">Project Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter project title"
            disabled={isLoading}
            maxLength="100"
            required
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
          <span className="char-count">
            {formData.title.length}/100
          </span>
        </div>

        {/* Description Field */}
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter project description"
            disabled={isLoading}
            maxLength="500"
            rows="4"
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
          <span className="char-count">
            {formData.description.length}/500
          </span>
        </div>

        {/* Budget and Status Row */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="budget">Budget ($)</label>
            <input
              type="number"
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              placeholder="Enter budget amount"
              disabled={isLoading}
              min="0"
              step="0.01"
            />
            {errors.budget && <span className="error-message">{errors.budget}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              disabled={isLoading}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Priority and Contact Row */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              disabled={isLoading}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact Person</label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleInputChange}
              placeholder="Enter contact name"
              disabled={isLoading}
              maxLength="100"
            />
          </div>
        </div>

        {/* Due Date and Location Row */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleInputChange}
              disabled={isLoading}
            />
            {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
            <small className="help-text">Format: YYYY-MM-DD</small>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Enter project location"
              disabled={isLoading}
              maxLength="100"
            />
          </div>
        </div>
      </div>

      {/* Form Footer */}
      <div className="form-footer">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner-small"></span>
              {project ? 'Saving...' : 'Creating...'}
            </>
          ) : (
            <>{project ? 'Save Changes' : 'Create Project'}</>
          )}
        </button>
      </div>

      <p className="required-note">* Required fields</p>
    </form>
  );
};

export default ProjectForm;
