import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

/**
 * Example App Component
 * Demonstrates how to use the Dashboard component with the backend API
 */
function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const API_URL = 'http://localhost:5000';

  // Fetch all projects from backend
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/projects`);
      if (!response.ok) throw new Error('Failed to fetch projects');
      const data = await response.json();
      setProjects(data.data || data || []);
    } catch (error) {
      console.warn('Backend not available, using sample data:', error.message);
      // Use sample data if backend is not available
      setProjects([]);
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
    const title = prompt('Enter project title:');
    if (!title) return;

    const newProject = {
      title,
      description: prompt('Enter description (optional):') || '',
      budget: parseFloat(prompt('Enter budget (optional):')) || 0,
      status: 'pending',
      priority: 'medium',
      contact: prompt('Enter contact person (optional):') || '',
      dueDate: prompt('Enter due date (YYYY-MM-DD, optional):') || '',
      location: prompt('Enter location (optional):') || '',
    };

    fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProject),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert('Project created successfully!');
          fetchProjects();
        } else {
          alert('Error creating project');
        }
      })
      .catch((err) => {
        console.error('Error:', err);
        alert('Failed to create project');
      });
  };

  // Handle Edit button click
  const handleEditClick = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    const title = prompt('Edit project title:', project.title);
    if (!title) return;

    const updatedProject = {
      title,
      description: prompt('Edit description:', project.description || '') || '',
      budget: parseFloat(prompt('Edit budget:', project.budget || 0)) || 0,
      status: prompt('Edit status (pending/in-progress/completed):', project.status) || 'pending',
      priority: prompt('Edit priority (low/medium/high/critical):', project.priority) || 'medium',
      contact: prompt('Edit contact:', project.contact || '') || '',
      dueDate: prompt('Edit due date (YYYY-MM-DD):', project.dueDate || '') || '',
      location: prompt('Edit location:', project.location || '') || '',
    };

    fetch(`${API_URL}/projects/${projectId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProject),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert('Project updated successfully!');
          fetchProjects();
        } else {
          alert('Error updating project');
        }
      })
      .catch((err) => {
        console.error('Error:', err);
        alert('Failed to update project');
      });
  };

  // Handle Delete button click
  const handleDeleteClick = (projectId) => {
    const confirm = window.confirm('Are you sure you want to delete this project?');
    if (!confirm) return;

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

  return (
    <Dashboard
      projects={projects}
      loading={loading}
      onAddClick={handleAddClick}
      onEditClick={handleEditClick}
      onDeleteClick={handleDeleteClick}
    />
  );
}

export default App;
