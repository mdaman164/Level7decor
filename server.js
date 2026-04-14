const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database/sqlite');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// ==================== CRUD ENDPOINTS ====================

// GET /projects - Get all projects
app.get('/projects', (req, res) => {
  db.getAllProjects((err, rows) => {
    if (err) {
      console.error('Error fetching projects:', err);
      res.status(500).json({ error: 'Failed to fetch projects', details: err.message });
    } else {
      res.json({
        success: true,
        count: rows.length,
        data: rows
      });
    }
  });
});

// GET /projects/:id - Get project by ID
app.get('/projects/:id', (req, res) => {
  const { id } = req.params;

  db.getProjectById(id, (err, row) => {
    if (err) {
      console.error('Error fetching project:', err);
      res.status(500).json({ error: 'Failed to fetch project', details: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Project not found' });
    } else {
      res.json({
        success: true,
        data: row
      });
    }
  });
});

// POST /projects - Create new project
app.post('/projects', (req, res) => {
  const { title, description, budget, status, priority, contact, dueDate, location } = req.body;

  // Validation
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  db.createProject(
    { title, description, budget, status, priority, contact, dueDate, location },
    function(err) {
      if (err) {
        console.error('Error creating project:', err);
        res.status(500).json({ error: 'Failed to create project', details: err.message });
      } else {
        res.status(201).json({
          success: true,
          message: 'Project created successfully',
          id: this.lastID,
          data: {
            id: this.lastID,
            title,
            description,
            budget,
            status: status || 'pending',
            priority: priority || 'medium',
            contact,
            dueDate,
            location
          }
        });
      }
    }
  );
});

// PUT /projects/:id - Update project
app.put('/projects/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, budget, status, priority, contact, dueDate, location } = req.body;

  // Validation
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  // Check if project exists
  db.getProjectById(id, (err, row) => {
    if (err) {
      console.error('Error fetching project:', err);
      res.status(500).json({ error: 'Failed to fetch project', details: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Project not found' });
    } else {
      // Update project
      db.updateProject(
        id,
        { title, description, budget, status, priority, contact, dueDate, location },
        (err) => {
          if (err) {
            console.error('Error updating project:', err);
            res.status(500).json({ error: 'Failed to update project', details: err.message });
          } else {
            res.json({
              success: true,
              message: 'Project updated successfully',
              id,
              data: {
                id,
                title,
                description,
                budget,
                status,
                priority,
                contact,
                dueDate,
                location
              }
            });
          }
        }
      );
    }
  });
});

// DELETE /projects/:id - Delete project
app.delete('/projects/:id', (req, res) => {
  const { id } = req.params;

  // Check if project exists
  db.getProjectById(id, (err, row) => {
    if (err) {
      console.error('Error fetching project:', err);
      res.status(500).json({ error: 'Failed to fetch project', details: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Project not found' });
    } else {
      // Delete project
      db.deleteProject(id, (err) => {
        if (err) {
          console.error('Error deleting project:', err);
          res.status(500).json({ error: 'Failed to delete project', details: err.message });
        } else {
          res.json({
            success: true,
            message: 'Project deleted successfully',
            id
          });
        }
      });
    }
  });
});

// ==================== ERROR HANDLING ====================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// ==================== SERVER STARTUP ====================

const server = app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`🚀 Project Management Backend Server`);
  console.log(`========================================`);
  console.log(`📍 Server running on: http://localhost:${PORT}`);
  console.log(`📊 API Base URL: http://localhost:${PORT}/projects`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
  console.log(`========================================\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\nShutting down server...');
  server.close(() => {
    console.log('Server closed');
    db.closeDatabase();
    process.exit(0);
  });
});

module.exports = app;
