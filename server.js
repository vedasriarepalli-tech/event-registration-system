const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let participants = [];

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <h1>Event Registration System</h1>

        <a href="/events">View Events</a><br><br>
        <a href="/register">Register for Event</a><br><br>
        <a href="/participants">View Participants</a>
    `);
});

// Events Page
app.get("/events", (req, res) => {
    res.send(`
        <h2>Available Events</h2>

        <ul>
            <li>Hackathon</li>
            <li>Coding Contest</li>
            <li>Web Development Workshop</li>
        </ul>

        <a href="/">Home</a>
    `);
});

// Registration Form
app.get("/register", (req, res) => {
    res.send(`
        <h2>Register for Event</h2>

        <form action="/register" method="POST">

            Name:
            <input type="text" name="name" required>
            <br><br>

            Event:
            <select name="event">
                <option>Hackathon</option>
                <option>Coding Contest</option>
                <option>Web Development Workshop</option>
            </select>
            <br><br>

            <button type="submit">Register</button>

        </form>

        <br>
        <a href="/">Home</a>
    `);
});

// Save Registration
app.post("/register", (req, res) => {

    const { name, event } = req.body;

    participants.push({
        name,
        event
    });

    res.send(`
        <h2>Registration Successful 🎉</h2>

        <p>Name: ${name}</p>
        <p>Event: ${event}</p>

        <a href="/participants">View Participants</a>
    `);
});

// Participants List
app.get("/participants", (req, res) => {

    let output = "<h2>Registered Participants</h2>";

    if (participants.length === 0) {
        output += "<p>No registrations yet.</p>";
    } else {
        participants.forEach((p, index) => {
            output += `
                <p>
                    ${index + 1}. ${p.name}
                    - ${p.event}
                </p>
            `;
        });
    }

    output += `<br><a href="/">Home</a>`;

    res.send(output);
});

app.listen(3001, () => {
    console.log("Server running on port 3001");
});