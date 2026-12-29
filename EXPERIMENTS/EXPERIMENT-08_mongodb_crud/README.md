# Experiment 08: MongoDB CRUD on studentDB.students

1. Insert 5 student records (insertMany)
2. Find all students older than 20 ({ age: { $gt: 20 } })
3. Update a student's age using $set
4. Delete one student (deleteOne)

## How to Run

    mongosh "mongodb://127.0.0.1:27017" --quiet --file student_operations.js

The script clears the collection first, so it can be re-run.
