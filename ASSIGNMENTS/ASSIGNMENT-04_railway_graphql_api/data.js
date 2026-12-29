// In-memory data store for Assignment 04
// availableSeats on train 12615 is 0 on purpose, to test the "no seats" error

const trains = [
  { id: "1", trainNumber: "12002", name: "Bhopal Shatabdi",      source: "New Delhi",    destination: "Bhopal",    availableSeats: 40 },
  { id: "2", trainNumber: "12301", name: "Howrah Rajdhani",      source: "Howrah",       destination: "New Delhi", availableSeats: 25 },
  { id: "3", trainNumber: "12951", name: "Mumbai Rajdhani",      source: "Mumbai",       destination: "New Delhi", availableSeats: 30 },
  { id: "4", trainNumber: "12627", name: "Karnataka Express",    source: "Bengaluru",    destination: "New Delhi", availableSeats: 50 },
  { id: "5", trainNumber: "12615", name: "Grand Trunk Express",  source: "Chennai",      destination: "New Delhi", availableSeats: 0 }
];

const passengers = [];
const bookings = [];

module.exports = { trains, passengers, bookings };
