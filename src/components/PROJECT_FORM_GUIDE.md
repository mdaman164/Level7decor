# 📝 ProjectForm Component Guide

A professional, fully-featured form component for creating and editing projects with built-in validation, error handling, and loading states.

## ✨ Features

✅ **Add & Edit modes** - Reusable for both creating and updating projects  
✅ **Form validation** - Real-time validation with error messages  
✅ **Loading state** - Disabled inputs and spinner during submission  
✅ **Character limits** - Count displays for text fields  
✅ **Responsive design** - Works on all screen sizes  
✅ **Accessible** - Proper labels, ARIA attributes, focus management  
✅ **Professional styling** - Modern design with smooth animations  

## 📁 Files

- `ProjectForm.js` - React component
- `ProjectForm.css` - Styling
- Usage examples below

## 🎯 Props

```typescript
interface ProjectFormProps {
  project?: {
    id: number;
    title: string;
    description?: string;
    budget?: number;
    status?: string;
    priority?: string;
    contact?: string;
    dueDate?: string;
    location?: string;
  } | null;
  onSubmit: (formData: FormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

interface FormData {
  title: string;
  description: string;
  budget: number | null;
  status: string;
  priority: string;
  contact: string;
  dueDate: string;
  location: string;
}
```

## 💻 Basic Usage

### Simple Modal Implementation

```javascript
import React, { useState } from 'react';
import ProjectForm from './components/ProjectForm';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddClick = () => {
    setEditingProject(null);
    setShowForm(true);
  };

  const handleEditClick = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    setEditingProject(project);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    try {
      const method = editingProject ? 'PUT' : 'POST';
      const url = editingProject
        ? `/projects/${editingProject.id}`
        : '/projects';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        alert(editingProject ? 'Updated!' : 'Created!');
        setShowForm(false);
        // Refresh projects list
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button onClick={handleAddClick}>Add Project</button>

      {showForm && (
        <div className="modal-overlay">
          <ProjectForm
            project={editingProject}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
            isLoading={isLoading}
          />
        </div>
      )}
    </>
  );
}
```

## 📋 Form Fields

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| title | text | ✅ | Max 100 chars |
| description | textarea | ❌ | Max 500 chars |
| budget | number | ❌ | Must be positive |
| status | select | ✅ | pending, in-progress, completed, on-hold, cancelled |
| priority | select | ✅ | low, medium, high, critical |
| contact | text | ❌ | Max 100 chars |
| dueDate | date | ❌ | YYYY-MM-DD format |
| location | text | ❌ | Max 100 chars |

## 🎯 Validation Rules

```javascript
// Title
- Required
- Max 100 characters

// Description
- Optional
- Max 500 characters

// Budget
- Optional
- Must be a number
- Must be positive (>= 0)

// Status
- Required
- Options: pending, in-progress, completed, on-hold, cancelled

// Priority
- Required
- Options: low, medium, high, critical

// Contact
- Optional
- Max 100 characters

// Due Date
- Optional
- Format: YYYY-MM-DD
- Can be any future or past date

// Location
- Optional
- Max 100 characters
```

## 🔄 Usage Modes

### Mode 1: Adding New Project

```javascript
<ProjectForm
  project={null}  // null for add mode
  onSubmit={(data) => createProject(data)}
  onCancel={() => closeForm()}
  isLoading={isCreating}
/>
```

### Mode 2: Editing Existing Project

```javascript
const editingProject = {
  id: 1,
  title: 'Website Redesign',
  description: 'Redesign UI/UX',
  budget: 5000,
  status: 'in-progress',
  priority: 'high',
  contact: 'John Doe',
  dueDate: '2026-05-31',
  location: 'Remote'
};

<ProjectForm
  project={editingProject}  // Project object for edit mode
  onSubmit={(data) => updateProject(editingProject.id, data)}
  onCancel={() => closeForm()}
  isLoading={isUpdating}
/>
```

## 🎨 Styling Customization

### Change Primary Color

Edit `ProjectForm.css`:

```css
.form-header {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}

.btn-primary {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}
```

### Change Form Width

```css
.project-form {
  max-width: 800px;  /* Change this */
}
```

### Change Input Style

```css
.form-group input,
.form-group textarea,
.form-group select {
  border-radius: 12px;  /* Change border radius */
  border: 2px solid #e0e0e0;  /* Change border */
}
```

## 🎭 CSS Classes Reference

```css
.project-form              /* Main form container */
.form-header              /* Top header section */
.form-close               /* Close button */
.form-body                /* Form fields section */
.form-group               /* Individual field group */
.form-row                 /* Multiple fields row */
.form-footer              /* Action buttons section */
.error-message            /* Error message text */
.char-count               /* Character counter */
.help-text                /* Help/hint text */
.spinner-small            /* Loading spinner */
.modal-overlay            /* Modal background */
```

## 📱 Responsive Behavior

- **Desktop**: Full width (max 600px), centered
- **Tablet**: 90% width, centered
- **Mobile**: Full width, slides up from bottom with dark overlay
- **Small Mobile**: Full viewport minus safe area

## 🔧 Advanced Integration

### With React Router

```javascript
import { useNavigate } from 'react-router-dom';

function EditProjectPage({ projectId }) {
  const navigate = useNavigate();
  const project = useProject(projectId);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    try {
      await updateProject(projectId, formData);
      navigate('/projects');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProjectForm
      project={project}
      onSubmit={handleSubmit}
      onCancel={() => navigate('/projects')}
      isLoading={isLoading}
    />
  );
}
```

### With Form Library (Formik)

```javascript
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  title: Yup.string().required('Title is required').max(100),
  budget: Yup.number().positive('Must be positive').nullable(),
  dueDate: Yup.date().nullable(),
});

<Formik
  initialValues={project}
  validationSchema={validationSchema}
  onSubmit={handleSubmit}
>
  {formik => <ProjectForm {...formik} />}
</Formik>
```

### With State Management (Redux)

```javascript
import { useDispatch } from 'react-redux';
import { createProject, updateProject } from './projectSlice';

function ProjectFormModal({ project }) {
  const dispatch = useDispatch();
  const isLoading = useSelector(state => state.projects.isLoading);

  const handleSubmit = (formData) => {
    if (project) {
      dispatch(updateProject({ id: project.id, ...formData }));
    } else {
      dispatch(createProject(formData));
    }
  };

  return (
    <ProjectForm
      project={project}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isLoading={isLoading}
    />
  );
}
```

## 🧪 Test Cases

### Test Adding Project

```javascript
// Expected: Form should be empty
// Type: "New Project"
// Click: Create Project
// Expected: Spinner shows, button disabled
// Expected: Success message, form closes
```

### Test Editing Project

```javascript
// Expected: Form populated with project data
// Change: Title to "Updated Project"
// Click: Save Changes
// Expected: Spinner shows, button disabled
// Expected: Success message, form closes
```

### Test Validation

```javascript
// Expected: Leave title empty, click Create
// Expected: Error message "Title is required"
// Expected: Field border turns red
// 
// Expected: Enter budget "-100"
// Expected: Error message "Budget must be positive"
```

### Test Loading State

```javascript
// Expected: All inputs disabled during submission
// Expected: Spinner visible in button
// Expected: Button text changes
// Expected: Close button disabled
```

## ♿ Accessibility Features

- ✅ Semantic HTML (`<form>`, `<label>`, `<input>`)
- ✅ Proper `for` attributes on labels
- ✅ Focus management
- ✅ Color contrast (WCAG AA)
- ✅ Error message association
- ✅ Disabled state indication
- ✅ Screen reader support

Test with:
```bash
npm install -D @testing-library/react @testing-library/jest-dom
```

## 🐛 Troubleshooting

### Form not submitting
- Check `onSubmit` callback is provided
- Verify validation passes
- Check validation errors in console

### Styling not applied
- Ensure `ProjectForm.css` is imported
- Check for CSS specificity conflicts
- Clear browser cache

### Modal won't close
- Check `onCancel` callback is provided
- Verify state is being updated
- Check for JavaScript errors

### Fields not populating on edit
- Verify project data structure matches expected format
- Check date format is YYYY-MM-DD
- Log formData to see actual values

## 📚 Related Components

- [Dashboard.js](./Dashboard.js) - Project listing component
- [Dashboard.css](./Dashboard.css) - Dashboard styling
- [App.js](./App.js) - Full integration example

## 🎓 Next Steps

1. ✅ Copy ProjectForm files to your project
2. ✅ Import in your App component
3. ✅ Connect to your API
4. ✅ Test Add/Edit/Create flows
5. ✅ Customize styling to match brand
6. ✅ Add additional validations
7. ✅ Integrate with form library (optional)

## 📝 License

ISC
