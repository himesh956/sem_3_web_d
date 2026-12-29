const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on("greet", (name) => {
  console.log("Hello, " + name + "!");
});

emitter.on("exit", () => {
  console.log("Exiting program. Goodbye!");
});

// Usage: node 1_greet_exit.js greet   OR   node 1_greet_exit.js exit
const action = process.argv[2] || "greet";

if (action === "greet") {
  emitter.emit("greet", "Himesh");
} else if (action === "exit") {
  emitter.emit("exit");
} else {
  console.log("Unknown action. Use: greet or exit");
}
