# Task Management System

## 1. Project Overview

The Task Management System is a REST API-based backend application developed using Node.js, Express.js, and MongoDB.

It allows users to create, view, update, delete, search, filter, and sort tasks. It also provides task statistics and validation.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman
- dotenv
- nodemon

## 3. Features

- Create a new task
- Retrieve all tasks
- Retrieve a single task by ID
- Update task details
- Delete tasks
- Search tasks by title
- Filter tasks by status
- Filter tasks by priority
- Sort tasks
- View task statistics
- Input validation
- Centralized error handling
- 404 route handling

## 4. Task Fields

| Field | Description |
|---|---|
| title | Task title (required) |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task deadline |
| createdAt | Task creation time |
| updatedAt | Last update time |

## 5. Project Structure

```text
task-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errormiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 6. Installation

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the project folder

```bash
cd task-management-system
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanagement
```

### Step 5: Start the server

```bash
npm run dev
```

Server runs at:

```text
http://localhost:5000
```

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check server status |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Get task statistics |

## 8. Search, Filter and Sorting

### Search by title

```text
GET /api/tasks?search=Learn
```

### Filter by status

```text
GET /api/tasks?status=Pending
```

### Filter by priority

```text
GET /api/tasks?priority=High
```

### Sort by newest

```text
GET /api/tasks?sort=newest
```

### Sort by oldest

```text
GET /api/tasks?sort=oldest
```

### Combined filters

```text
GET /api/tasks?status=Pending&priority=High&sort=newest
```

## 9. Testing

All API endpoints were tested using Postman.

Testing includes:

- Task creation
- Retrieving tasks
- Updating tasks
- Deleting tasks
- Search and filters
- Sorting
- Task statistics
- Input validation
- Invalid task ID handling
- Task not found handling
- Undefined route handling

## 10. Conclusion

The Task Management System demonstrates backend development using Node.js, Express.js, and MongoDB. It provides RESTful APIs, database integration, validation, filtering, sorting, and centralized error handling.