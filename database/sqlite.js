const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file path
const dbPath = path.join(__dirname, '../projects.db');

// Create or open database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeDatabase();
  }
});

// Initialize database table
function initializeDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        budget REAL,
        status TEXT DEFAULT 'pending',
        priority TEXT DEFAULT 'medium',
        contact TEXT,
        dueDate TEXT,
        location TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
      } else {
        console.log('Projects table initialized successfully');
      }
    });
  });
}

// Get all projects
function getAllProjects(callback) {
  db.all('SELECT * FROM projects ORDER BY createdAt DESC', callback);
}

// Get project by ID
function getProjectById(id, callback) {
  db.get('SELECT * FROM projects WHERE id = ?', [id], callback);
}

// Create new project
function createProject(project, callback) {
  const { title, description, budget, status, priority, contact, dueDate, location } = project;
  db.run(
    `INSERT INTO projects (title, description, budget, status, priority, contact, dueDate, location)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, description, budget, status || 'pending', priority || 'medium', contact, dueDate, location],
    callback
  );
}

// Update project
function updateProject(id, project, callback) {
  const { title, description, budget, status, priority, contact, dueDate, location } = project;
  db.run(
    `UPDATE projects 
     SET title = ?, description = ?, budget = ?, status = ?, priority = ?, contact = ?, dueDate = ?, location = ?, updatedAt = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [title, description, budget, status, priority, contact, dueDate, location, id],
    callback
  );
}

// Delete project
function deleteProject(id, callback) {
  db.run('DELETE FROM projects WHERE id = ?', [id], callback);
}

// Close database
function closeDatabase() {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed');
    }
  });
}

module.exports = {
  db,
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  closeDatabase
};
