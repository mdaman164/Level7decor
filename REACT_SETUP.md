# 🚀 React Setup & Installation Guide

Complete guide to setting up the React frontend for the Project Management Dashboard.

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- A running Express backend (see backend README.md)

## 🎯 Option 1: Create React App from Scratch (Recommended)

### Step 1: Create New React App

```bash
npx create-react-app level7decor-frontend
cd level7decor-frontend
```

### Step 2: Copy Dashboard Component

Navigate to your project and copy these files:

```bash
# Copy component files
cp /path/to/Dashboard.js src/components/
cp /path/to/Dashboard.css src/components/

# Copy App files
cp /path/to/App.js src/
cp /path/to/App.css src/
```

### Step 3: Update index.js

Replace `src/index.js` with:

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### Step 4: Create index.css

Create `src/index.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace;
}

#root {
  width: 100%;
  min-height: 100vh;
}
```

### Step 5: Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## 🎯 Option 2: Use Existing React Project

### Step 1: Copy Component Files

```bash
# Copy into your existing React project
cp /path/to/Dashboard.js src/components/
cp /path/to/Dashboard.css src/components/
cp /path/to/App.js src/
cp /path/to/App.css src/
```

### Step 2: Import Dashboard Component

In your `App.js` or any component:

```javascript
import Dashboard from './components/Dashboard';

// Use the component
<Dashboard
  projects={projects}
  loading={loading}
  onAddClick={handleAdd}
  onEditClick={handleEdit}
  onDeleteClick={handleDelete}
/>
```

## 📦 Project Structure

After setup, your project should look like:

```
your-project/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── ...
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   └── Dashboard.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── ...
├── package.json
├── README.md
└── ...
```

## 🔧 Configuration

### Enable CORS on Backend

Your Express backend needs CORS enabled:

```javascript
const cors = require('cors');
app.use(cors());
```

### API URL Configuration

In `App.js`, update the API_URL:

```javascript
const API_URL = 'http://localhost:3000'; // Backend address
```

For production, use environment variables:

```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
```

Create `.env` file:

```
REACT_APP_API_URL=https://your-api-url.com
```

## 🚀 Running the Application

### Development Mode

```bash
# Terminal 1: Run React frontend
cd level7decor-frontend
npm start

# Terminal 2: Run Express backend
cd Level7decor
npm start
```

Both will run on their respective ports:
- Frontend: http://localhost:3000 (React)
- Backend: http://localhost:3000 (Express) - change to 3001 if conflict

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🧪 Testing the Integration

### 1. Start Backend Server

```bash
cd Level7decor
npm start
```

Expected output:
```
========================================
🚀 Project Management Backend Server
========================================
📍 Server running on: http://localhost:3000
📊 API Base URL: http://localhost:3000/projects
```

### 2. Start React Frontend

```bash
cd level7decor-frontend
npm start
```

Expected output:
```
Compiled successfully!

You can now view level7decor-frontend in the browser.
  Local:            http://localhost:3000
```

### 3. Test the Dashboard

- You should see the Project Management Dashboard
- Click "Add Project" to create a project
- View projects in the card layout
- Click "Edit" to modify a project
- Click "Delete" to remove a project

## 📚 Available Scripts

### `npm start`
Runs the app in development mode with hot reload.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm run eject`
⚠️ One-way operation. Exposes all configuration files.

## 🔌 API Integration Example

The `App.js` file includes full API integration:

```javascript
// Fetch projects from backend
const fetchProjects = async () => {
  setLoading(true);
  try {
    const response = await fetch(`${API_URL}/projects`);
    const data = await response.json();
    setProjects(data.data || []);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    setLoading(false);
  }
};

// Create new project
const handleAddClick = () => {
  const title = prompt('Project title:');
  
  fetch(`${API_URL}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, /* other fields */ })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) fetchProjects();
    });
};
```

## 🐛 Troubleshooting

### Port 3000 Already in Use

If port 3000 is taken, start React on a different port:

```bash
PORT=3001 npm start
```

Update API_URL in code:
```javascript
const API_URL = 'http://localhost:3000'; // Backend still on 3000
```

### CORS Errors

Ensure backend has CORS enabled:

```javascript
const cors = require('cors');
app.use(cors());
```

### Module Not Found

```bash
npm install
```

### Dashboard Not Displaying

1. Check if Dashboard.js and Dashboard.css are in `src/components/`
2. Verify import statement: `import Dashboard from './components/Dashboard';`
3. Check browser console for errors

### API Connection Failed

1. Verify backend is running: `npm start` in Level7decor folder
2. Check API_URL is correct
3. Verify CORS is enabled on backend
4. Check network tab in DevTools

## 🎨 Customization

### Change Port

```bash
PORT=3001 npm start
```

### Update Environment Variables

Create `.env.local`:

```
REACT_APP_API_URL=http://localhost:3000
REACT_APP_TITLE=Project Management Dashboard
```

Use in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL;
const TITLE = process.env.REACT_APP_TITLE;
```

### Add a Modal for Add/Edit

Example with react-modal:

```bash
npm install react-modal
```

```javascript
import Modal from 'react-modal';

const [modalOpen, setModalOpen] = useState(false);
const [editingId, setEditingId] = useState(null);

const handleAddClick = () => {
  setEditingId(null);
  setModalOpen(true);
};

const handleEditClick = (id) => {
  setEditingId(id);
  setModalOpen(true);
};

const handleModalClose = () => {
  setModalOpen(false);
};
```

## 📊 Adding More Features

### Add Search Filter

```javascript
const [searchTerm, setSearchTerm] = useState('');

const filteredProjects = projects.filter(p =>
  p.title.toLowerCase().includes(searchTerm.toLowerCase())
);

<input
  type="text"
  placeholder="Search projects..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

<Dashboard projects={filteredProjects} {...otherProps} />
```

### Add Sorting

```javascript
const [sortBy, setSortBy] = useState('createdAt');

const sortedProjects = [...projects].sort((a, b) => {
  if (sortBy === 'title') {
    return a.title.localeCompare(b.title);
  } else if (sortBy === 'budget') {
    return b.budget - a.budget;
  }
  return new Date(b.createdAt) - new Date(a.createdAt);
});
```

### Add Pagination

```javascript
const [page, setPage] = useState(1);
const itemsPerPage = 10;

const paginatedProjects = projects.slice(
  (page - 1) * itemsPerPage,
  page * itemsPerPage
);

const totalPages = Math.ceil(projects.length / itemsPerPage);
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop 'build' folder to netlify.com
```

### Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/repo-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

Then run:
```bash
npm run deploy
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Create React App Guide](https://create-react-app.dev)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)

## 🎓 Next Steps

1. ✅ Set up React project
2. ✅ Copy Dashboard component
3. ✅ Connect to backend API
4. ✅ Test CRUD operations
5. ✅ Add modal for better UX
6. ✅ Add filters/search
7. ✅ Deploy to production

---

**Ready to build?** Run `npm start` and start developing! 🚀
