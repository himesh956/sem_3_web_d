# Experiment 05: Routes for GET, POST, PUT and DELETE

## Aim

Create routes that handle GET, POST, PUT and DELETE in Node.js using the built-in http module (no framework).

## Routes

| Method | Route | Operation |
|--------|-------|-----------|
| GET | /items | Get all items |
| GET | /items/:id | Get one item |
| POST | /items | Add an item (JSON body with name) |
| PUT | /items/:id | Update an item |
| DELETE | /items/:id | Delete an item |

## How to Run

    node routes.js

Server runs at http://localhost:4000/items

## Test (PowerShell)

    curl.exe http://localhost:4000/items
    curl.exe -X POST http://localhost:4000/items -H "Content-Type: application/json" -d "{\"name\":\"Eraser\"}"
    curl.exe -X PUT http://localhost:4000/items/1 -H "Content-Type: application/json" -d "{\"name\":\"Gel Pen\"}"
    curl.exe -X DELETE http://localhost:4000/items/2
