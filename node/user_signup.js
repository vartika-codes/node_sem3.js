import EventEmitter from "node:events";

const emitter = new EventEmitter();

// Event 1: Add user to DB
emitter.on("userSignup", (name, email) => {
    console.log(`User ${name} added to Database`);
});

// Event 2: Welcome Notification
emitter.on("userSignup", (name, email) => {
    console.log(`Welcome ${name}! Notification sent`);
});

// Event 3: Welcome Email
emitter.on("userSignup", (name, email) => {
    console.log(`Welcome Email sent to ${email}`);
});

// User Signup
const name = "Vartika";
const email = "vartika@gmail.com";

console.log("User Signup Started...");

// Trigger Event
emitter.emit("userSignup", name, email);