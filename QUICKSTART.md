# 🚀 Quick Start Guide

Get the Project Management Backend running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd Level7decor
npm install
```

**What gets installed:**
- `express` - Web server framework
- `sqlite3` - Database
- `cors` - Cross-origin support
- `body-parser` - Request parsing

## Step 2: Start the Server

```bash
npm start
```

**Expected Output:**
```
========================================
🚀 Project Management Backend Server
========================================
📍 Server running on: http://localhost:3000
📊 API Base URL: http://localhost:3000/projects
❤️  Health Check: http://localhost:3000/health
========================================
```

## Step 3: Test the API

### Option A: Using cURL (Command Line)

**Create a project:**
```bash
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Project",
    "description": "Testing the API",
    "budget": 1000,
    "status": "pending",
    "priority": "high",
    "contact": "Your Name",
    "dueDate": "2026-12-31",
    "location": "Your Location"
  }'
```

**Get all projects:**
```bash
curl http://localhost:3000/projects
```

**Get one project:**
```bash
curl http://localhost:3000/projects/1
```

**Update a project:**
```bash
curl -X PUT http://localhost:3000/projects/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Project",
    "description": "Updated",
    "budget": 2000,
    "status": "in-progress",
    "priority": "high",
    "contact": "Your Name",
    "dueDate": "2026-12-31",
    "location": "Your Location"
  }'
```

**Delete a project:**
```bash
curl -X DELETE http://localhost:3000/projects/1
```

### Option B: Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create a new collection "Project Management API"
3. Add these requests:

| Method | URL | Body |
|--------|-----|------|
| GET | http://localhost:3000/projects | - |
| POST | http://localhost:3000/projects | JSON (see below) |
| GET | http://localhost:3000/projects/1 | - |
| PUT | http://localhost:3000/projects/1 | JSON (see below) |
| DELETE | http://localhost:3000/projects/1 | - |

**POST/PUT Body Example:**
```json
{
  "title": "Project Title",
  "description": "Project description",
  "budget": 5000,
  "status": "pending",
  "priority": "high",
  "contact": "Contact person",
  "dueDate": "2026-12-31",
  "location": "Project location"
}
```

### Option C: Using Node.js Script

```bash
node examples/example-requests.js
```

## File Structure

```
Level7decor/
├── server.js                 # Main server file
├── package.json              # Dependencies
├── database/
│   └── sqlite.js            # Database setup
├── examples/
│   └── example-requests.js  # Test examples
├── projects.db              # Database (auto-created)
└── README.md                # Full documentation
```

## API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /health | Check server status |
| GET | /projects | Get all projects |
| GET | /projects/:id | Get one project |
| POST | /projects | Create project |
| PUT | /projects/:id | Update project |
| DELETE | /projects/:id | Delete project |

## Database Fields

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER | Auto-increment, Primary Key |
| title | TEXT | Required |
| description | TEXT | Optional |
| budget | REAL | Optional |
| status | TEXT | Default: "pending" |
| priority | TEXT | Default: "medium" |
| contact | TEXT | Optional |
| dueDate | TEXT | Optional |
| location | TEXT | Optional |
| createdAt | DATETIME | Auto timestamp |
| updatedAt | DATETIME | Auto timestamp |

## Stopping the Server

Press `Ctrl + C` in your terminal

## Development Mode

For auto-restart on file changes:
```bash
npm run dev
```

## Common Issues

**Q: Port 3000 already in use?**
```bash
PORT=3001 npm start
```

**Q: "Module not found" error?**
```bash
npm install
```

**Q: Database locked?**
Kill the existing process and restart

## Next Steps

1. ✅ Read [README.md](README.md) for full documentation
2. ✅ Try the [example-requests.js](examples/example-requests.js)
3. ✅ Build a frontend to use this API
4. ✅ Add authentication/validation
5. ✅ Deploy to cloud (Heroku, AWS, etc.)

---

**Need help?** Check the full README.md for detailed documentation!
