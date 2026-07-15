# Student Management API using Express.js

## Overview

This project is a simple Student Management REST API built using Express.js. It demonstrates the fundamentals of backend development by implementing CRUD (Create, Read, Update, Delete) operations on student data. The application uses an in-memory array to store data, making it ideal for learning Express.js without requiring a database.

The project also covers important Express concepts such as routing, middleware, route parameters, query parameters, JSON responses, and handling different HTTP methods.

---

## Features

- Express.js server setup
- Custom middleware for logging requests
- Get all students
- Get a student by ID
- Filter students by course using query parameters
- Add a new student
- Update existing student details
- Delete a student
- Return responses in JSON format
- Uses an in-memory array (no database)

---

## Technologies Used

- Node.js
- Express.js
- JavaScript

---

## Project Structure

```
student-management-api/
│
├── node_modules/
├── package.json
├── package-lock.json
└── server.js
```

---

## Installation


### Move into the project folder

```bash
cd day24

```

### Install dependencies

```bash
npm install
```

### Start the server

```bash
node server.js
```

The server will start at:

```
http://localhost:3000
```

---

## API Endpoints

### Welcome Route

**GET /**

Returns a welcome message.

Example:

```
GET http://localhost:3000/
```

---

### Get All Students

**GET /students**

Returns all students.

Example:

```
GET http://localhost:3000/students
```

---

### Get Student by ID

**GET /students/:id**

Returns a student based on the provided ID.

Example:

```
GET http://localhost:3000/students/1
```

---

### Filter Students by Course

**GET /students?course=React**

Returns only students enrolled in the specified course.

Example:

```
GET http://localhost:3000/students?course=React
```

---

### Add a Student

**POST /students**

Request Body:

```json
{
  "id": 4,
  "name": "Priya",
  "course": "Express",
  "age": 22
}
```

Success Response:

```json
{
  "success": true,
  "message": "Student added successfully",
  "student": {
    "id": 4,
    "name": "Priya",
    "course": "Express",
    "age": 22
  }
}
```

---

### Update Student

**PUT /students/:id**

Example:

```
PUT http://localhost:3000/students/2
```

Request Body:

```json
{
  "name": "Anjali Sharma",
  "course": "Node.js",
  "age": 23
}
```

Success Response:

```json
{
  "success": true,
  "message": "Student updated successfully",
  "student": {
    "id": 2,
    "name": "Anjali Sharma",
    "course": "Node.js",
    "age": 23
  }
}
```

---

### Delete Student

**DELETE /students/:id**

Example:

```
DELETE http://localhost:3000/students/2
```

Success Response:

```json
{
  "success": true,
  "message": "Student deleted successfully"
}
```

---

## Middleware

The project uses a custom middleware that runs before every request.

It logs:

- HTTP Request Method
- Request URL
- Current Time

Example terminal output:

```
GET /students - 10:30:45 AM
POST /students - 10:32:01 AM
PUT /students/2 - 10:33:12 AM
DELETE /students/2 - 10:34:20 AM
```

---

## Concepts Covered

- Express.js
- Express Server
- Routing
- Route Handlers
- Middleware
- HTTP Methods
- Route Parameters
- Query Parameters
- Request Object
- Response Object
- JSON Responses
- Status Codes
- CRUD Operations

---

## Testing the API

The API can be tested using:

- Postman
- Thunder Client
- Browser (GET requests)

---

## Future Improvements

- Connect with MongoDB
- Add data validation
- Implement error handling middleware
- Separate routes and controllers
- Use Express Router
- Add authentication and authorization
- Store environment variables using dotenv

---

## Learning Outcomes

Through this project, I learned how to:

- Set up an Express.js server
- Create routes for different HTTP methods
- Handle route parameters and query parameters
- Build CRUD APIs
- Work with JSON requests and responses
- Use middleware to process requests
- Test APIs using Postman and Thunder Client
- Understand the basics of backend development with Express.js

---

## Author

**Avisha Aswal**
