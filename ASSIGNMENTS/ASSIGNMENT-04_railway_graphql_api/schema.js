const { buildSchema, GraphQLError } = require("graphql");
const { trains, passengers, bookings } = require("./data");

const schema = buildSchema(`
  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  enum BookingStatus {
    CONFIRMED
    CANCELLED
  }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: String!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: BookingStatus!
  }

  input BookingInput {
    trainNumber: String!
    passengerName: String!
    passengerAge: Int!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: String!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: String!): Booking!
  }
`);

// ---------- helpers ----------

// custom GraphQL error with an error code in extensions
function fail(message, code) {
  return new GraphQLError(message, undefined, undefined, undefined, undefined, undefined, { code: code });
}

function same(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

function generatePNR() {
  let pnr;
  do {
    pnr = String(Math.floor(1000000000 + Math.random() * 9000000000));
  } while (bookings.some((b) => b.pnr === pnr));
  return pnr;
}

// nested resolvers: functions are called lazily by GraphQL, so Booking -> Passenger -> Bookings works
function toPassenger(p) {
  return {
    id: p.id,
    name: p.name,
    age: p.age,
    bookings: () => bookings.filter((b) => b.passengerId === p.id).map(toBooking)
  };
}

function toBooking(b) {
  return {
    pnr: b.pnr,
    seatClass: b.seatClass,
    status: b.status,
    train: () => trains.find((t) => t.id === b.trainId),
    passenger: () => toPassenger(passengers.find((p) => p.id === b.passengerId))
  };
}

// ---------- root resolvers ----------

const root = {
  // Query: filter trains by route and show live seats
  searchTrains: ({ source, destination }) => {
    return trains.filter((t) => same(t.source, source) && same(t.destination, destination));
  },

  // Query: nested ticket, train and passenger info
  bookingByPNR: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr.trim());
    if (!booking) {
      throw fail("No booking found for PNR " + pnr, "BOOKING_NOT_FOUND");
    }
    return toBooking(booking);
  },

  // Mutation: validate seats, deduct a seat, generate PNR
  bookTicket: ({ input }) => {
    const train = trains.find((t) => t.trainNumber === input.trainNumber.trim());
    if (!train) {
      throw fail("Train " + input.trainNumber + " not found", "TRAIN_NOT_FOUND");
    }
    if (!input.passengerName.trim()) {
      throw fail("Passenger name is required", "INVALID_INPUT");
    }
    if (input.passengerAge < 1 || input.passengerAge > 120) {
      throw fail("Passenger age must be between 1 and 120", "INVALID_INPUT");
    }
    if (train.availableSeats <= 0) {
      throw fail("No seats available on train " + train.trainNumber + " (" + train.name + ")", "NO_SEATS_AVAILABLE");
    }

    let passenger = passengers.find((p) => same(p.name, input.passengerName) && p.age === input.passengerAge);
    if (!passenger) {
      passenger = { id: String(passengers.length + 1), name: input.passengerName.trim(), age: input.passengerAge };
      passengers.push(passenger);
    }

    train.availableSeats -= 1;

    const booking = {
      pnr: generatePNR(),
      trainId: train.id,
      passengerId: passenger.id,
      seatClass: input.seatClass,
      status: "CONFIRMED"
    };
    bookings.push(booking);
    return toBooking(booking);
  },

  // Mutation: cancel booking and restore the seat
  cancelTicket: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr.trim());
    if (!booking) {
      throw fail("No booking found for PNR " + pnr, "BOOKING_NOT_FOUND");
    }
    if (booking.status === "CANCELLED") {
      throw fail("Booking " + pnr + " is already cancelled", "ALREADY_CANCELLED");
    }
    const train = trains.find((t) => t.id === booking.trainId);
    train.availableSeats += 1;
    booking.status = "CANCELLED";
    return toBooking(booking);
  }
};

module.exports = { schema, root };
