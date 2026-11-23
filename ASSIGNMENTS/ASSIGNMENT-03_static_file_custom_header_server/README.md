# Assignment 03: Static File and Custom Header Server in Node.js

Node.js HTTP server built with http.createServer() that returns plain text, HTML and JSON responses with proper status codes and custom headers.

## Routes

| Method | Route | Operation |
|--------|-------|-----------|
| GET | / | Plain text greeting, status 200 |
| GET | /about | Simple HTML page with custom headers, status 200 |
| GET | /info | Server and request metadata in JSON, status 200 |
| ANY | /* | 404 Not Found with error message |

## How to Run

    node server.js

Server runs at http://localhost:3000
