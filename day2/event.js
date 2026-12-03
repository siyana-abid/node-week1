const EventEmitter = require("events");

const event = new EventEmitter();

// Create an event listener
event.on("welcome", () => {
    console.log("Welcome to Node.js");
});

// Trigger the event
event.emit("welcome");


// const EventEmitter = require("events");

// const event = new EventEmitter();

// event.on("greet", (name) => {
//     console.log("Hello " + name);
// });

// event.emit("greet", "Siyana");