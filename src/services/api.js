import axios from 'axios';

/**
 * API Service
 * Handles all HTTP requests to the backend server
 * Base URL: http://localhost:3000
 */

// Create axios instance with configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth tokens (if needed in future)
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here in the future
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with a status code outside 2xx range
      console.error('API Error Response:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('API No Response:', error.request);
    } else {
      // Error in request setup
      console.error('API Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * GET all projects
 * @returns {Promise<Array>} Array of projects
 * @throws {Error} Network or server error
 */
export const getProjects = async () => {
  try {
    const response = await api.get('/projects');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to fetch projects'
    );
  }
};

/**
 * GET project by ID
 * @param {number} id - Project ID
 * @returns {Promise<Object>} Project object
 * @throws {Error} Network or server error
 */
export const getProjectById = async (id) => {
  try {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('Project not found');
    }
    throw new Error(
      error.response?.data?.message || `Failed to fetch project with ID ${id}`
    );
  }
};

/**
 * CREATE a new project
 * @param {Object} projectData - Project data object
 * @param {string} projectData.title - Project title (required)
 * @param {string} [projectData.description] - Project description
 * @param {number} [projectData.budget] - Project budget
 * @param {string} [projectData.status] - Project status (pending, in-progress, completed)
 * @param {string} [projectData.priority] - Project priority (low, medium, high, critical)
 * @param {string} [projectData.contact] - Contact person name
 * @param {string} [projectData.dueDate] - Due date (YYYY-MM-DD format)
 * @param {string} [projectData.location] - Project location
 * @returns {Promise<Object>} Created project with ID
 * @throws {Error} Network or validation error
 */
export const createProject = async (projectData) => {
  try {
    // Validate required fields
    if (!projectData.title || projectData.title.trim() === '') {
      throw new Error('Project title is required');
    }

    // Sanitize data
    const sanitizedData = {
      title: projectData.title.trim(),
      description: projectData.description?.trim() || '',
      budget: projectData.budget ? parseFloat(projectData.budget) : 0,
      status: projectData.status || 'pending',
      priority: projectData.priority || 'medium',
      contact: projectData.contact?.trim() || '',
      dueDate: projectData.dueDate || null,
      location: projectData.location?.trim() || '',
    };

    const response = await api.post('/projects', sanitizedData);
    return response.data;
  } catch (error) {
    if (error.message.includes('required')) {
      throw error; // Re-throw validation errors
    }
    throw new Error(
      error.response?.data?.message || 'Failed to create project'
    );
  }
};

/**
 * UPDATE an existing project
 * @param {number} id - Project ID
 * @param {Object} projectData - Updated project data
 * @param {string} [projectData.title] - Project title
 * @param {string} [projectData.description] - Project description
 * @param {number} [projectData.budget] - Project budget
 * @param {string} [projectData.status] - Project status
 * @param {string} [projectData.priority] - Project priority
 * @param {string} [projectData.contact] - Contact person name
 * @param {string} [projectData.dueDate] - Due date
 * @param {string} [projectData.location] - Project location
 * @returns {Promise<Object>} Updated project
 * @throws {Error} Network or validation error
 */
export const updateProject = async (id, projectData) => {
  try {
    if (!id || isNaN(id)) {
      throw new Error('Valid project ID is required');
    }

    // Sanitize data - only include fields that are provided
    const sanitizedData = {};
    
    if (projectData.title !== undefined) {
      const trimmedTitle = projectData.title.trim();
      if (!trimmedTitle) {
        throw new Error('Project title cannot be empty');
      }
      sanitizedData.title = trimmedTitle;
    }
    
    if (projectData.description !== undefined) {
      sanitizedData.description = projectData.description.trim();
    }
    
    if (projectData.budget !== undefined) {
      sanitizedData.budget = parseFloat(projectData.budget);
    }
    
    if (projectData.status !== undefined) {
      sanitizedData.status = projectData.status;
    }
    
    if (projectData.priority !== undefined) {
      sanitizedData.priority = projectData.priority;
    }
    
    if (projectData.contact !== undefined) {
      sanitizedData.contact = projectData.contact.trim();
    }
    
    if (projectData.dueDate !== undefined) {
      sanitizedData.dueDate = projectData.dueDate;
    }
    
    if (projectData.location !== undefined) {
      sanitizedData.location = projectData.location.trim();
    }

    const response = await api.put(`/projects/${id}`, sanitizedData);
    return response.data;
  } catch (error) {
    if (error.message.includes('required') || error.message.includes('cannot be empty')) {
      throw error; // Re-throw validation errors
    }
    if (error.response?.status === 404) {
      throw new Error('Project not found');
    }
    throw new Error(
      error.response?.data?.message || `Failed to update project with ID ${id}`
    );
  }
};

/**
 * DELETE a project
 * @param {number} id - Project ID
 * @returns {Promise<Object>} Deletion response message
 * @throws {Error} Network or server error
 */
export const deleteProject = async (id) => {
  try {
    if (!id || isNaN(id)) {
      throw new Error('Valid project ID is required');
    }

    const response = await api.delete(`/projects/${id}`);
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('Project not found');
    }
    if (error.message.includes('Valid project ID')) {
      throw error; // Re-throw validation errors
    }
    throw new Error(
      error.response?.data?.message || `Failed to delete project with ID ${id}`
    );
  }
};

/**
 * CHECK API health
 * Useful for debugging connection issues
 * @returns {Promise<Object>} Health status
 * @throws {Error} Network or server error
 */
export const checkHealthStatus = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to check API health'
    );
  }
};

export default api;
