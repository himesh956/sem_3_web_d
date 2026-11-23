const EventEmitter = require("events");

// A fake "button" that behaves like a DOM element
class Button extends EventEmitter {
  constructor(name) {
    super();
    this.name = name;
  }
  addEventListener(type, handler) {
    this.on(type, handler);
  }
  dispatchEvent(type, data) {
    this.emit(type, data);
  }
}

const btn = new Button("submitBtn");

btn.addEventListener("click", (e) => {
  console.log("Button clicked at x=" + e.x + ", y=" + e.y);
});

btn.addEventListener("hover", () => {
  console.log("Mouse is hovering on " + btn.name);
});

btn.dispatchEvent("hover");
btn.dispatchEvent("click", { x: 10, y: 20 });
