# 🧭 Navigation Quick Reference

## Files Created

```
src/
├── App-navigation.js          ← Main app with useState
├── App.css                    ← App styles (updated)
├── components/
│   ├── Navbar.js             ← Navigation bar component
│   └── Navbar.css            ← Navigation styling
├── pages/
│   ├── Dashboard.js          ← Dashboard page
│   ├── Quotation.js          ← Quotation page
│   └── Payments.js           ← Payments page
└── styles/
    └── Pages.css             ← Page styling
```

## How to Use

### 1. Use This in index.js
```javascript
import App from './App-navigation';
```

### 2. Or Rename
```bash
# Rename App-navigation.js to App.js
```

### 3. Start App
```bash
npm start
```

## Code Structure

### App.js - State Management
```javascript
const [currentPage, setCurrentPage] = useState('dashboard');

const renderPage = () => {
  switch (currentPage) {
    case 'dashboard': return <Dashboard />;
    case 'quotation': return <Quotation />;
    case 'payments': return <Payments />;
  }
};

return (
  <>
    <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
    {renderPage()}
  </>
);
```

### Navbar.js - Navigation
```javascript
<button onClick={() => onPageChange('dashboard')}>
  Dashboard
</button>
```

## Keys to Success

✅ Store current page in **useState**
✅ Pass **currentPage** and **setCurrentPage** to Navbar
✅ Use **switch statement** to render pages
✅ Add **active class** based on currentPage
✅ Call **onPageChange** on button click

## When User Clicks Button

```
Click → onClick handler → onPageChange('quotation') 
→ setCurrentPage('quotation') → App re-renders 
→ renderPage() returns <Quotation /> 
→ New page displays
```

## Adding New Page (4 Steps)

1. Create `src/pages/NewPage.js`
2. Import in App-navigation.js
3. Add case in switch:
   ```javascript
   case 'newpage':
     return <NewPage />;
   ```
4. Add button in Navbar.js:
   ```javascript
   <button onClick={() => onPageChange('newpage')}>
     New Page
   </button>
   ```

## Props Passed to Navbar

```javascript
<Navbar 
  currentPage="dashboard"              // Current active page
  onPageChange={setCurrentPage}        // Callback to change page
/>
```

## Pages Available

| Page | Component | Purpose |
|------|-----------|---------|
| Dashboard | Dashboard.js | Stats & overview |
| Quotation | Quotation.js | Manage quotations |
| Payments | Payments.js | Track payments |

## CSS Classes

```css
.navbar               /* Navigation bar */
.nav-button          /* Navigation buttons */
.nav-button.active   /* Active button (white) */
.page-container      /* Page wrapper */
.page-transition     /* Page animation */
```

## Common Customizations

**Change active button color:**
```css
.nav-button.active {
  background: white;
  color: #667eea;
}
```

**Change page animation:**
```css
.page-transition {
  animation: pageSlideIn 0.3s ease-out;
}
```

**Add new button:**
```javascript
<button
  className={`nav-button ${currentPage === 'settings' ? 'active' : ''}`}
  onClick={() => onPageChange('settings')}
>
  ⚙️ Settings
</button>
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Page doesn't change | Check onPageChange is passed to Navbar |
| Button not highlighting | Verify active class styling |
| Styling not working | Import CSS files |
| Console errors | Check imports and prop names |

## File Structure Summary

```
App.js (State Manager)
  └─ useState('dashboard')
  └─ Navbar (navigation to pages)
  └─ Page Renderer (Dashboard | Quotation | Payments)
```

## Key Differences vs react-router

| Feature | Our Approach | react-router |
|---------|-------------|-------------|
| URL routing | ❌ No | ✅ Yes |
| Back button | ❌ No | ✅ Yes |
| Bookmarkable | ❌ No | ✅ Yes |
| Dependencies | ✅ None | ❌ Required |
| Complexity | ✅ Simple | ❌ Complex |
| Learning curve | ✅ Steep | ❌ Easy |
| Setup time | ✅ 5 mins | ❌ 30+ mins |

## Next Steps

1. ✅ Copy all files to your project
2. ✅ Import App-navigation in index.js
3. ✅ Run `npm start`
4. ✅ Click navbar buttons to navigate
5. ✅ Read STATE_BASED_NAVIGATION.md for details

---

**Need more info?** See **STATE_BASED_NAVIGATION.md** for complete guide!
