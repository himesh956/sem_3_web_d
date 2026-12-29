# Assignment 04: Railway Ticket Booking GraphQL API

Multi-relational GraphQL API built with Express and express-graphql to manage trains, passengers and ticket bookings, with nested queries, enums and seat availability validation.

## Schema

| Type | Fields |
|------|--------|
| Train | id, trainNumber, name, source, destination, availableSeats |
| Passenger | id, name, age, bookings (nested list of tickets) |
| Booking | pnr, train (nested), passenger (nested), seatClass, status |

Enums: `SeatClass` (SLEEPER, AC_3, AC_2) and `BookingStatus` (CONFIRMED, CANCELLED)

Input type: `BookingInput` (trainNumber, passengerName, passengerAge, seatClass)

## Operations

| Type | Operation | Description |
|------|-----------|-------------|
| Query | searchTrains(source, destination) | Filter trains by route and check live seats |
| Query | bookingByPNR(pnr) | Fetch nested ticket, train and passenger info |
| Mutation | bookTicket(input) | Validate seat availability, deduct seat and generate PNR |
| Mutation | cancelTicket(pnr) | Cancel booking and restore available seat count |

## Error handling

Custom GraphQL errors with a code in `extensions`:

| Code | When |
|------|------|
| NO_SEATS_AVAILABLE | availableSeats <= 0 |
| TRAIN_NOT_FOUND | unknown train number |
| BOOKING_NOT_FOUND | unknown PNR |
| ALREADY_CANCELLED | cancelling a cancelled booking |
| INVALID_INPUT | empty name or invalid age |

## Files

| File | Purpose |
|------|---------|
| server.js | Express server with GraphiQL enabled |
| schema.js | GraphQL schema, enums, input type and resolvers |
| data.js | In-memory trains, passengers and bookings |
| sample_queries.graphql | Ready queries to test in GraphiQL |

## How to Run

    npm install
    node server.js

Open http://localhost:4001/graphql (GraphiQL) and use the queries from `sample_queries.graphql`.

Data is stored in memory, so it resets every time the server restarts. Train 12615 has 0 seats on purpose, to test the validation error.
