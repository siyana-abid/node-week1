const EventEmitter = require("events");

const event = new EventEmitter();

// Create an event listener
event.on("welcome", () => {
    console.log("Welcome to Node.js");
});

// Trigger the event
event.emit("welcome");