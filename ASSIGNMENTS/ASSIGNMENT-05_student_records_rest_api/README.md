# Assignment 05: Student Records REST API with MongoDB

Persistent Student Record Management REST API built with Node.js, Express.js and MongoDB (Mongoose).

## Student schema

| Field | Type | Rules |
|-------|------|-------|
| name | String | Required |
| email | String | Required, unique |
| age | Number | Required, min 18 |
| course | String | Required |
| enrollmentDate | Date | Default: Date.now |

## API routes

| Method | Route | Operation | Status codes |
|--------|-------|-----------|--------------|
| POST | /students | Add a new student | 201, 400 |
| GET | /students | Get all students, optional `?minAge=20` | 200, 400 |
| GET | /students/:id | Fetch a student by ID | 200, 400, 404 |
| PUT | /students/:id | Update a student's age or details (uses `$set`) | 200, 400, 404 |
| DELETE | /students/:id | Delete a student | 200, 400, 404 |

Handled cases:

- Invalid MongoDB ObjectId returns 400
- Student not found returns 404
- Duplicate email returns 400 with an error message
- Validation errors (missing field, age below 18) return 400 with a list of messages
- Invalid JSON body returns 400

## Folder structure

    ASSIGNMENT-05_student_records_rest_api/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── studentController.js
    ├── models/
    │   └── Student.js
    ├── routes/
    │   └── studentRoutes.js
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── README.md
    └── server.js

## Setup

1. Install dependencies

        npm install

2. Create a `.env` file from the example

        copy .env.example .env

3. Make sure MongoDB is running locally, or put your MongoDB Atlas URI in `MONGO_URI` inside `.env`
4. Start the server

        node server.js

Server runs at http://localhost:5001/students

The `.env` file is ignored by git, so your database credentials are never pushed.

## API usage (PowerShell)

    $base = "http://localhost:5001/students"

    # Create
    $s = Invoke-RestMethod -Method Post -Uri $base -ContentType "application/json" -Body '{"name":"Rahul","email":"rahul@example.com","age":21,"course":"B.Tech CSE"}'

    # Get all, and with minAge filter
    Invoke-RestMethod -Uri $base
    Invoke-RestMethod -Uri "$base?minAge=20"

    # Get by id
    Invoke-RestMethod -Uri "$base/$($s._id)"

    # Update age
    Invoke-RestMethod -Method Put -Uri "$base/$($s._id)" -ContentType "application/json" -Body '{"age":22}'

    # Delete
    Invoke-RestMethod -Method Delete -Uri "$base/$($s._id)"

Sending the same email twice returns `400` with "A student with this email already exists".
