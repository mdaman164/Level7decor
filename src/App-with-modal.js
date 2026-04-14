import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import ProjectForm from './components/ProjectForm';
import './App.css';

/**
 * Advanced App Component with Modal Form
 * Demonstrates Dashboard + ProjectForm integration
 * This is an enhanced version with modal dialog for better UX
 */
function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const API_URL = 'http://localhost:3000';

  // Fetch all projects from backend
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/projects`);
      if (!response.ok) throw new Error('Failed to fetch projects');
      const data = await response.json();
      setProjects(data.data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
      alert('Failed to load projects. Make sure the backend is running on port 3000.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch projects on component mount
  useEffect(() => {
    fetchProjects();
  }, []);

  // Handle Add Project button click
  const handleAddClick = () => {
    setEditingProject(null);
    setShowForm(true);
  };

  // Handle Edit button click
  const handleEditClick = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setEditingProject(project);
      setShowForm(true);
    }
  };

  // Handle Delete button click
  const handleDeleteClick = (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    fetch(`${API_URL}/projects/${projectId}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert('Project deleted successfully!');
          fetchProjects();
        } else {
          alert('Error deleting project');
        }
      })
      .catch((err) => {
        console.error('Error:', err);
        alert('Failed to delete project');
      });
  };

  // Handle form submission (Create or Update)
  const handleFormSubmit = async (formData) => {
    setFormLoading(true);

    try {
      const method = editingProject ? 'PUT' : 'POST';
      const url = editingProject
        ? `${API_URL}/projects/${editingProject.id}`
        : `${API_URL}/projects`;

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert(
          editingProject
            ? 'Project updated successfully!'
            : 'Project created successfully!'
        );
        setShowForm(false);
        setEditingProject(null);
        fetchProjects();
      } else {
        alert(data.error || 'Error processing request');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to process request');
    } finally {
      setFormLoading(false);
    }
  };

  // Handle form cancel
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <div className="app-container">
      <Dashboard
        projects={projects}
        loading={loading}
        onAddClick={handleAddClick}
        onEditClick={handleEditClick}
        onDeleteClick={handleDeleteClick}
      />

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <ProjectForm
            project={editingProject}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
            isLoading={formLoading}
          />
        </div>
      )}
    </div>
  );
}

export default App;
