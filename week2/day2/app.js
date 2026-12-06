
import express from "express";

const app = express();

app.use(express.json());

// Array
let users = [
    { id: 1, name: "Siyana", email: "siyana@gmail.com" },
    { id: 2, name: "Aisha", email: "aisha@gmail.com" }
];

// POST - Create user
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email
    };

    users.push(newUser);

    res.json(newUser);
});

// GET - Get all users
app.get("/users", (req, res) => {
    res.json(users);
});

// GET - Get user by ID
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    res.json(user);
});

// PUT - Update user
app.put("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    user.name = req.body.name;
    user.email = req.body.email;

    res.json(user);
});

// DELETE - Delete user
app.delete("/users/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);

    res.json({ message: "User deleted successfully" });
});

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
