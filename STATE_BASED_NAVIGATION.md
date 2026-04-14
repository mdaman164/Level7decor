# 🧭 State-Based Navigation Guide

A complete guide for implementing state-based navigation in React **without react-router**.

## 📋 Files Created

1. **App-navigation.js** - Main app with useState-based page switching
2. **Navbar.js** - Navigation bar with page selection buttons
3. **Dashboard.js** - Dashboard page
4. **Quotation.js** - Quotation management page
5. **Payments.js** - Payments tracking page
6. **Navbar.css** - Navigation styling
7. **Pages.css** - Page styling

## 🎯 Architecture Overview

This implementation uses **state-based navigation** with a simple pattern:

```
App (uses useState)
  ├── Navbar (receives currentPage and callback)
  └── Page Content (rendered based on currentPage state)
```

## 📝 How It Works

### 1. App.js - State Management

```javascript
import React, { useState } from 'react';

function App() {
  // State for tracking current page
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Switch between pages
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'quotation':
        return <Quotation />;
      case 'payments':
        return <Payments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      {/* Pass state and setter to Navbar */}
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      {/* Render page based on state */}
      <main className="app-content">
        {renderPage()}
      </main>
    </div>
  );
}
```

### 2. Navbar.js - Navigation Buttons

```javascript
function Navbar({ currentPage, onPageChange }) {
  return (
    <nav className="navbar">
      <button
        className={`nav-button ${currentPage === 'dashboard' ? 'active' : ''}`}
        onClick={() => onPageChange('dashboard')}
      >
        Dashboard
      </button>

      <button
        className={`nav-button ${currentPage === 'quotation' ? 'active' : ''}`}
        onClick={() => onPageChange('quotation')}
      >
        Quotation
      </button>

      <button
        className={`nav-button ${currentPage === 'payments' ? 'active' : ''}`}
        onClick={() => onPageChange('payments')}
      >
        Payments
      </button>
    </nav>
  );
}
```

## 🎨 Component Structure

### Prop Flow

```
App Component (State Manager)
├── currentPage: 'dashboard' | 'quotation' | 'payments'
├── onPageChange: Function to update currentPage
│
├─► Navbar Component
│   ├─ Receives: currentPage, onPageChange
│   └─ Action: Calls onPageChange('dashboard') on button click
│
└─► Page Component (Dashboard | Quotation | Payments)
    └─ Receives: Rendered based on currentPage state
```

## 🚀 Usage

### Basic Setup

```javascript
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Quotation from './pages/Quotation';
import Payments from './pages/Payments';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'quotation':
        return <Quotation />;
      case 'payments':
        return <Payments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>{renderPage()}</main>
    </div>
  );
}

export default App;
```

## 📱 Pages Available

### 1. Dashboard
- Statistics cards
- Recent projects display
- Quick overview

### 2. Quotation
- Create quotations
- View all quotations
- Edit/Delete operations
- Status tracking

### 3. Payments
- Payment history
- Track completed and pending payments
- Payment methods
- Total amounts

## 🎯 Adding New Pages

### Step 1: Create Page Component

```javascript
// src/pages/Settings.js
import React from 'react';

function Settings() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Settings</h1>
      </div>
      {/* Page content */}
    </div>
  );
}

export default Settings;
```

### Step 2: Import in App.js

```javascript
import Settings from './pages/Settings';
```

### Step 3: Add to Switch Statement

```javascript
const renderPage = () => {
  switch (currentPage) {
    case 'dashboard':
      return <Dashboard />;
    case 'quotation':
      return <Quotation />;
    case 'payments':
      return <Payments />;
    case 'settings':        // Add this
      return <Settings />;  // Add this
    default:
      return <Dashboard />;
  }
};
```

### Step 4: Add Button to Navbar

```javascript
<button
  className={`nav-button ${currentPage === 'settings' ? 'active' : ''}`}
  onClick={() => onPageChange('settings')}
>
  ⚙️ Settings
</button>
```

## 🔄 Page Switching Behavior

### What Happens When User Clicks Button

1. User clicks "Quotation" button in Navbar
2. `onClick={() => onPageChange('quotation')}` is triggered
3. `setCurrentPage('quotation')` updates state
4. App re-renders
5. `renderPage()` returns `<Quotation />` component
6. Active button styling applied via `{currentPage === 'quotation' ? 'active' : ''}`

### Example Flow

```
Initial State: currentPage = 'dashboard'
    ↓
User clicks "Payments" button
    ↓
onPageChange('payments') called
    ↓
setCurrentPage('payments') updates state
    ↓
App re-renders
    ↓
renderPage() returns <Payments />
    ↓
New page displayed with animation
```

## 💡 Advanced Patterns

### Pattern 1: Page with Parameters

```javascript
const [currentPage, setCurrentPage] = useState('dashboard');
const [pageParams, setPageParams] = useState({});

const navigateTo = (page, params = {}) => {
  setCurrentPage(page);
  setPageParams(params);
};

const renderPage = () => {
  switch (currentPage) {
    case 'quotation-detail':
      return <QuotationDetail id={pageParams.id} />;
    default:
      return <Dashboard />;
  }
};

// Usage
navigateTo('quotation-detail', { id: 123 });
```

### Pattern 2: Page History/Back Button

```javascript
const [pageHistory, setPageHistory] = useState(['dashboard']);
const [currentPage, setCurrentPage] = useState('dashboard');

const navigateTo = (page) => {
  setPageHistory([...pageHistory, page]);
  setCurrentPage(page);
};

const goBack = () => {
  if (pageHistory.length > 1) {
    const newHistory = pageHistory.slice(0, -1);
    setPageHistory(newHistory);
    setCurrentPage(newHistory[newHistory.length - 1]);
  }
};
```

### Pattern 3: Prevent Navigation

```javascript
const [canNavigate, setCanNavigate] = useState(true);

const handleNavigation = (page) => {
  if (!canNavigate) {
    alert('Please complete the current form');
    return;
  }
  setCurrentPage(page);
};
```

## ✅ Advantages of State-Based Navigation

- ✅ No additional routing library needed
- ✅ Simple and easy to understand
- ✅ Easy to implement page transitions
- ✅ Full state control
- ✅ Works great for small to medium apps
- ✅ Easy to add custom logic

## ⚠️ When to Use Alternative

Consider **react-router** if:
- You need URL-based routing
- You want browser back/forward buttons to work
- You need URL parameters
- You're building a large, complex application
- You need bookmarkable pages

## 🎨 Styling Tips

### Active Button Styling

The navbar automatically highlights active buttons:

```css
.nav-button {
  background: rgba(255, 255, 255, 0.15);
}

.nav-button.active {
  background: white;
  color: #667eea;
}
```

### Page Transition Animation

Pages fade in smoothly:

```css
.page-transition {
  animation: pageSlideIn 0.3s ease-out;
}

@keyframes pageSlideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

## 🧪 Testing Navigation

### Manual Testing Checklist

- [ ] Click Dashboard - Dashboard page loads
- [ ] Click Quotation - Quotation page loads
- [ ] Click Payments - Payments page loads
- [ ] Active button styling shows correctly
- [ ] Page transition animation plays
- [ ] Each page displays correct content
- [ ] Navbar stays sticky at top
- [ ] Mobile layout responsive

## 📊 Performance Considerations

All page components are mounted even if not visible. For optimization:

```javascript
// Lazy load pages
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Quotation = React.lazy(() => import('./pages/Quotation'));
const Payments = React.lazy(() => import('./pages/Payments'));

// Use Suspense
<Suspense fallback={<Spinner />}>
  {renderPage()}
</Suspense>
```

## 🔐 Common Pitfalls

### ❌ Forgetting to Pass Setter Function

```javascript
// Wrong
<Navbar currentPage={currentPage} onChange={currentPage} />

// Correct
<Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
```

### ❌ Not Updating Button Active State

```javascript
// Wrong - button never shows as active
<button onClick={() => setCurrentPage('dashboard')}>
  Dashboard
</button>

// Correct - button shows active when currentPage === 'dashboard'
<button className={currentPage === 'dashboard' ? 'active' : ''}>
  Dashboard
</button>
```

### ❌ Forgetting to Import Pages

```javascript
// Missing imports will cause errors
import Dashboard from './pages/Dashboard';  // ✅ Import
import Quotation from './pages/Quotation';  // ✅ Import
import Payments from './pages/Payments';    // ✅ Import
```

## 📚 File Structure

```
src/
├── App-navigation.js        # Main app with navigation state
├── App.css                  # App styling
├── components/
│   ├── Navbar.js           # Navigation component
│   └── Navbar.css          # Navigation styling
├── pages/
│   ├── Dashboard.js        # Dashboard page
│   ├── Quotation.js        # Quotation page
│   └── Payments.js         # Payments page
└── styles/
    └── Pages.css           # Page styling
```

## 🚀 Deployment Considerations

### For Static Site Hosting (Vercel, Netlify)

No special configuration needed! State-based navigation works with:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

Just deploy the built React app normally.

## 🎓 Learning Resources

- React State: https://react.dev/reference/react/useState
- React Hooks: https://react.dev/reference/react
- JavaScript Switch: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch

---

**Happy navigating!** 🧭
