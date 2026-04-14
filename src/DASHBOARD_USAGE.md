# 🎨 React Dashboard Component

A fully featured React Dashboard component for displaying and managing projects with a beautiful card-based layout.

## 📋 Features

✅ **Responsive card layout** - Works on desktop, tablet, and mobile  
✅ **Project statistics** - Total, in-progress, completed, and budget totals  
✅ **Status & Priority badges** - Color-coded for quick identification  
✅ **CRUD buttons** - Add, Edit, and Delete project actions  
✅ **Loading state** - Animated spinner during data fetch  
✅ **Empty state** - User-friendly message when no projects exist  
✅ **Timestamps** - Shows when projects were created  
✅ **Clean styling** - Modern gradient design with smooth animations  
✅ **Accessibility** - Proper focus states and semantic HTML  

## 📁 Project Structure

```
Level7decor/
├── src/
│   ├── components/
│   │   ├── Dashboard.js          # Main Dashboard component
│   │   └── Dashboard.css         # Dashboard styles
│   ├── App.js                    # Example App with API integration
│   ├── App.css                   # App styles
│   ├── index.js                  # React entry point
│   └── index.css                 # Global styles
├── public/
│   └── index.html               # HTML template
├── server.js                     # Backend server
├── package.json                  # Dependencies
└── README.md                     # Documentation
```

## 🚀 Component Props

### Dashboard Component Props

```javascript
<Dashboard
  projects={Array}          // Array of project objects
  loading={Boolean}         // Show loading spinner
  onAddClick={Function}     // Called when "Add Project" button clicked
  onEditClick={Function}    // Called when "Edit" button clicked (receives project id)
  onDeleteClick={Function}  // Called when "Delete" button clicked (receives project id)
/>
```

### Project Object Structure

```javascript
{
  id: 1,                              // Unique identifier
  title: "Website Redesign",         // Project name (required)
  description: "Redesign UI/UX",     // Project description
  budget: 5000,                      // Budget amount
  status: "in-progress",             // pending | in-progress | completed | on-hold | cancelled
  priority: "high",                  // low | medium | high | critical
  contact: "John Doe",               // Contact person
  dueDate: "2026-05-31",            // Due date (YYYY-MM-DD format)
  location: "Remote",                // Project location
  createdAt: "2026-04-14T10:30:00",  // Creation timestamp
  updatedAt: "2026-04-14T10:30:00"   // Last update timestamp
}
```

## 💻 Installation

### 1. Create React App (if starting from scratch)

```bash
npx create-react-app level7decor-frontend
cd level7decor-frontend
```

### 2. Copy Dashboard Component

```bash
# Copy Dashboard.js and Dashboard.css into src/components/
cp /path/to/Dashboard.js src/components/
cp /path/to/Dashboard.css src/components/
```

### 3. Install Dependencies (if needed)

```bash
npm install
```

> Dashboard only requires React (no additional dependencies!)

## 📝 Basic Usage

### Simple Usage in App.js

```javascript
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch projects from your API
    fetch('http://localhost:3000/projects')
      .then(res => res.json())
      .then(data => setProjects(data.data || []))
      .catch(err => console.error(err));
  }, []);

  const handleAddClick = () => {
    // Open modal or form to add project
    console.log('Add project clicked');
  };

  const handleEditClick = (projectId) => {
    // Open modal or form to edit project
    console.log('Edit project:', projectId);
  };

  const handleDeleteClick = (projectId) => {
    // Delete project
    console.log('Delete project:', projectId);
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
```

## 🎯 Integration with Backend

### Example: Full Integration with Express API

```javascript
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const API_URL = 'http://localhost:3000';

  // Fetch all projects
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/projects`);
      const data = await response.json();
      setProjects(data.data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleAddClick = () => {
    const title = prompt('Project title:');
    if (!title) return;

    const newProject = {
      title,
      description: prompt('Description:') || '',
      budget: parseFloat(prompt('Budget:')) || 0,
      status: 'pending',
      priority: 'medium',
      contact: prompt('Contact:') || '',
      dueDate: prompt('Due date (YYYY-MM-DD):') || '',
      location: prompt('Location:') || ''
    };

    fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProject)
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('Project created!');
          fetchProjects();
        }
      })
      .catch(err => alert('Error creating project'));
  };

  const handleEditClick = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const title = prompt('Edit title:', project.title) || project.title;
    
    const updated = {
      ...project,
      title
      // Add other fields as needed
    };

    fetch(`${API_URL}/projects/${projectId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('Project updated!');
          fetchProjects();
        }
      })
      .catch(err => alert('Error updating project'));
  };

  const handleDeleteClick = (projectId) => {
    if (!window.confirm('Delete this project?')) return;

    fetch(`${API_URL}/projects/${projectId}`, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('Project deleted!');
          fetchProjects();
        }
      })
      .catch(err => alert('Error deleting project'));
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
```

## 🎨 Customization

### Change Color Scheme

Edit `Dashboard.css` and modify the gradient color:

```css
/* Change primary gradient */
.dashboard {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Change button color */
.btn-primary {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}
```

### Customize Status Badge Colors

In `Dashboard.js`, modify the `getStatusColor()` function:

```javascript
const getStatusColor = (status) => {
  const statusMap = {
    pending: '#FFA500',       // Your color
    'in-progress': '#2196F3', // Your color
    completed: '#4CAF50',     // Your color
    // Add more statuses
  };
  return statusMap[status?.toLowerCase()] || '#757575';
};
```

### Customize Priority Badge Colors

In `Dashboard.js`, modify the `getPriorityColor()` function:

```javascript
const getPriorityColor = (priority) => {
  const priorityMap = {
    low: '#4CAF50',
    medium: '#FFC107',
    high: '#FF9800',
    critical: '#F44336',
  };
  return priorityMap[priority?.toLowerCase()] || '#757575';
};
```

## 📱 Responsive Breakpoints

The Dashboard is fully responsive with breakpoints for:

- **Desktop**: 1024px and above - 3-4 column grid
- **Tablet**: 768px to 1023px - 2 column grid
- **Mobile**: Below 768px - Single column
- **Small Mobile**: Below 480px - Optimized for small screens

## 🔧 Styling Classes Reference

```css
.dashboard              /* Main container */
.dashboard-header      /* Top header with title and button */
.dashboard-stats       /* Statistics cards container */
.stat-card             /* Individual stat card */
.projects-container    /* Projects wrapper */
.projects-grid         /* Grid layout for cards */
.project-card          /* Individual project card */
.card-header           /* Card title and badges */
.card-body             /* Card content area */
.card-footer           /* Action buttons area */
.btn                   /* Button base */
.btn-primary           /* Primary button */
.btn-secondary         /* Secondary button */
.btn-danger            /* Danger/delete button */
.badge                 /* Status/priority badge */
```

## ♿ Accessibility Features

- ✅ Semantic HTML structure
- ✅ Focus states on all interactive elements
- ✅ Color contrast ratios meet WCAG AA standards
- ✅ Proper button and link labeling
- ✅ Screen reader support with proper headings

## 🧪 Testing Examples

### Test with Sample Data

```javascript
const sampleProjects = [
  {
    id: 1,
    title: "Website Redesign",
    description: "Redesign company website",
    budget: 5000,
    status: "in-progress",
    priority: "high",
    contact: "John Doe",
    dueDate: "2026-05-31",
    location: "Remote"
  },
  {
    id: 2,
    title: "Mobile App",
    description: "Build iOS and Android app",
    budget: 15000,
    status: "pending",
    priority: "high",
    contact: "Jane Smith",
    dueDate: "2026-08-31",
    location: "New York"
  }
];

// Use in your component
<Dashboard
  projects={sampleProjects}
  loading={false}
  onAddClick={() => console.log('Add')}
  onEditClick={(id) => console.log('Edit:', id)}
  onDeleteClick={(id) => console.log('Delete:', id)}
/>
```

## 📊 Features Breakdown

### Dashboard Header
- Application title
- "Add Project" button
- Sticky on scroll (optional enhancement)

### Statistics Section
- Total number of projects
- Number of in-progress projects
- Number of completed projects
- Total budget across all projects

### Project Cards
- **Header**: Project title with status and priority badges
- **Body**: Description, budget, contact, due date, location
- **Footer**: Edit and Delete action buttons
- **Meta**: Creation date

### Loading State
- Animated spinner
- Text message

### Empty State
- Icon
- Message prompting user to create first project
- Create button

## 🚀 Performance Tips

1. **Memoization**: Use `React.memo()` if Dashboard is re-rendered frequently
2. **Virtual Scrolling**: For large lists (100+ items), consider react-window
3. **Lazy Loading**: Load projects from API with pagination
4. **Caching**: Cache projects in localStorage or state management library

## 🛠️ Troubleshooting

### Projects not displaying
- Check if `projects` prop is passed correctly
- Verify data structure matches expected format
- Check browser console for errors

### Styling issues
- Ensure `Dashboard.css` is imported
- Check for CSS conflicts with global styles
- Clear browser cache

### API integration issues
- Verify backend server is running on port 3000
- Check CORS is enabled on backend
- Verify API endpoints match

## 📚 Related Files

- [App.js](./src/App.js) - Example integration with backend
- [Dashboard.js](./src/components/Dashboard.js) - Component code
- [Dashboard.css](./src/components/Dashboard.css) - Component styles
- [Backend README](./README.md) - Express API documentation

## 🎓 Next Steps

1. ✅ Integrate with API (see Example above)
2. ✅ Add modal/form for Add/Edit operations
3. ✅ Add toast notifications for user feedback
4. ✅ Add filters and sorting
5. ✅ Add search functionality
6. ✅ Add export to CSV/PDF
7. ✅ Add bulk operations

## 📝 License

ISC
