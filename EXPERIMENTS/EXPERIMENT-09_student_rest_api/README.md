# Experiment 09: REST API using Express and MongoDB

REST API for the `students` collection of the `studentDB` database.

| Method | Route | Operation |
|--------|-------|-----------|
| POST | /students | Add a new student |
| GET | /students | Retrieve all students |
| GET | /students/:id | Retrieve one student |
| PUT | /students/:id | Update a student by ID |
| DELETE | /students/:id | Delete a student by ID |

Student fields: name, rollNo, branch, age

## Setup

1. Keep MongoDB running locally (mongodb://127.0.0.1:27017)
2. Install and start

        npm install
        node server.js

Server runs at http://localhost:5000/students

To use another database (for example MongoDB Atlas) set the MONGO_URI environment variable.
