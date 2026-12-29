# Experiment 01: EventEmitter, DOM-like events and event loop

## Aim

1. Create a custom EventEmitter that triggers "greet" or "exit"
2. Simulate DOM-like event handling in Node.js using events
3. Visualize the event loop using setTimeout, setImmediate and process.nextTick

## Files

| File | Purpose |
|------|---------|
| 1_greet_exit.js | Custom EventEmitter class with "greet" and "exit" events |
| 2_dom_like_events.js | Fake button with addEventListener and dispatchEvent built on events |
| 3_event_loop.js | Shows the order of sync code, nextTick, promises, setTimeout and setImmediate |

## How to Run

    node 1_greet_exit.js greet
    node 1_greet_exit.js exit
    node 2_dom_like_events.js
    node 3_event_loop.js

## Event loop order

Synchronous code runs first, then process.nextTick, then promise microtasks, then setTimeout (timers phase) and setImmediate (check phase). The order of setTimeout and setImmediate can change slightly from system to system.
