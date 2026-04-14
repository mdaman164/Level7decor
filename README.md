# Project Management Backend

A complete Node.js + Express backend for project management software with SQLite database and full CRUD operations.

## 🎯 Features

- ✅ Express.js REST API
- ✅ SQLite database (automatic initialization)
- ✅ Full CRUD operations
- ✅ CORS enabled
- ✅ JSON responses
- ✅ Error handling
- ✅ Graceful shutdown

## 📋 Project Fields

- **id**: Auto-increment primary key
- **title**: Project name (required)
- **description**: Project description
- **budget**: Project budget amount
- **status**: Project status (default: "pending")
- **priority**: Priority level (default: "medium")
- **contact**: Contact person
- **dueDate**: Project due date
- **location**: Project location
- **createdAt**: Auto timestamp
- **updatedAt**: Auto timestamp

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to project directory**
```bash
cd Level7decor
```

2. **Install dependencies**
```bash
npm install
```

This will install:
- `express` - Web framework
- `sqlite3` - SQLite database driver
- `cors` - Cross-Origin Resource Sharing
- `body-parser` - JSON and URL-encoded body parsing

## 🚀 Running the Server

### Production Mode
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### 1. Get All Projects
```
GET /projects
```
**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Website Redesign",
      "description": "Redesign company website",
      "budget": 5000,
      "status": "in-progress",
      "priority": "high",
      "contact": "John Doe",
      "dueDate": "2026-05-31",
      "location": "Remote",
      "createdAt": "2026-04-14T10:30:00.000Z",
      "updatedAt": "2026-04-14T10:30:00.000Z"
    }
  ]
}
```

### 2. Get Project by ID
```
GET /projects/:id
```
**Example:** `GET /projects/1`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Website Redesign",
    ...
  }
}
```

### 3. Create New Project
```
POST /projects
Content-Type: application/json
```
**Request Body:**
```json
{
  "title": "Mobile App Development",
  "description": "Build iOS and Android app",
  "budget": 15000,
  "status": "pending",
  "priority": "high",
  "contact": "Jane Smith",
  "dueDate": "2026-08-31",
  "location": "New York"
}
```

**Response:** (201 Created)
```json
{
  "success": true,
  "message": "Project created successfully",
  "id": 2,
  "data": { ... }
}
```

### 4. Update Project
```
PUT /projects/:id
Content-Type: application/json
```
**Example:** `PUT /projects/1`

**Request Body:**
```json
{
  "title": "Website Redesign v2",
  "description": "Updated redesign",
  "budget": 6000,
  "status": "in-progress",
  "priority": "high",
  "contact": "John Doe",
  "dueDate": "2026-06-15",
  "location": "Remote"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Project updated successfully",
  "id": 1,
  "data": { ... }
}
```

### 5. Delete Project
```
DELETE /projects/:id
```
**Example:** `DELETE /projects/1`

**Response:**
```json
{
  "success": true,
  "message": "Project deleted successfully",
  "id": 1
}
```

## 🔍 Health Check

```
GET /health
```
**Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2026-04-14T10:30:00.000Z"
}
```

## 📁 Project Structure

```
Level7decor/
├── server.js                 # Main Express server file
├── package.json              # Project dependencies
├── database/
│   └── sqlite.js            # Database connection and operations
└── projects.db              # SQLite database (auto-created)
```

## 🧪 Testing with cURL

### Create a project
```bash
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Project",
    "description": "Testing the API",
    "budget": 1000,
    "status": "pending",
    "priority": "medium",
    "contact": "Test User",
    "dueDate": "2026-12-31",
    "location": "Test Location"
  }'
```

### Get all projects
```bash
curl http://localhost:3000/projects
```

### Get specific project
```bash
curl http://localhost:3000/projects/1
```

### Update project
```bash
curl -X PUT http://localhost:3000/projects/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Project",
    "description": "Updated description",
    "budget": 2000,
    "status": "in-progress",
    "priority": "high",
    "contact": "Updated User",
    "dueDate": "2026-12-31",
    "location": "Updated Location"
  }'
```

### Delete project
```bash
curl -X DELETE http://localhost:3000/projects/1
```

## 🧩 Testing with Postman

1. **Import the following requests:**
   - POST http://localhost:3000/projects (Create)
   - GET http://localhost:3000/projects (Get All)
   - GET http://localhost:3000/projects/1 (Get by ID)
   - PUT http://localhost:3000/projects/1 (Update)
   - DELETE http://localhost:3000/projects/1 (Delete)

2. **Set Content-Type header** to `application/json` for POST and PUT requests

## 📝 Request Validation

- **Title** is required for POST and PUT requests
- All other fields are optional
- Default values: 
  - `status`: "pending"
  - `priority`: "medium"

## 🛡️ Error Handling

The API returns appropriate HTTP status codes:
- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **404**: Not Found
- **500**: Server Error

Error response format:
```json
{
  "error": "Error message",
  "details": "Optional error details"
}
```

## 🔧 Troubleshooting

### Port already in use
If port 3000 is already in use, you can specify a different port:
```bash
PORT=3001 npm start
```

### Database locked error
This typically means the previous instance didn't shut down properly. Try:
```bash
# Kill the process on port 3000
netstat -ano | findstr :3000  # Windows
kill -9 <PID>
```

### Module not found errors
Ensure all dependencies are installed:
```bash
rm -rf node_modules
npm install
```

## 📚 Dependencies Information

- **express**: Fast, unopinionated web framework
- **sqlite3**: SQLite database module
- **cors**: Middleware for handling CORS
- **body-parser**: Body parsing middleware
- **nodemon** (dev): Auto-restarts server on file changes

## 🎓 Next Steps

- Add authentication (JWT)
- Add input validation library (express-validator)
- Add logging (winston)
- Add database migrations
- Deploy to cloud (Heroku, AWS, etc.)

## 📄 License

ISC

## 👨‍💻 Author

Created for Level 7 Decor Project Management
