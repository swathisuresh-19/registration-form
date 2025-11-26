const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid'); // Install this: npm install uuid

const app = express();
const PORT = 3000;

// Use CORS to allow your frontend (on a different port) to access the API
app.use(cors());
app.use(bodyParser.json());

// In-memory 'database' (array)
let users = [
    { id: uuidv4(), fullName: "Alice Johnson", email: "alice@example.com", phoneNumber: "1234567890", address: "123 Main St", note: "Test" },
    { id: uuidv4(), fullName: "Bob Smith", email: "bob@example.com", phoneNumber: "0987654321", address: "456 Oak Ave", note: "Test" }
];

// --- API Endpoints (/users) ---

// 1. GET /users (fetchUsers)
app.get('/users', (req, res) => {
    // Returns all users
    res.json(users);
});

// 2. POST /users (Registration Logic)
app.post('/users', (req, res) => {
    const newUser = {
        id: uuidv4(), // Generate a unique ID
        fullName: req.body.fullName,
        email: req.body.email,
        phoneNumber: req.body.phoneNumber,
        address: req.body.address,
        note: req.body.note || '', // Optional note field
    };

    if (!newUser.fullName || !newUser.email || !newUser.address) {
        return res.status(400).json({ message: "Missing required fields: fullName, email, or address." });
    }

    users.push(newUser);
    console.log("New user registered:", newUser);
    // Respond with 201 Created and the new user object
    res.status(201).json(newUser);
});

// 3. PUT /users/:id (updateUser)
app.put('/users/:id', (req, res) => {
    const userId = req.params.id;
    const index = users.findIndex(u => u.id === userId);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    // Update the user details
    users[index] = {
        ...users[index], // Keep existing data
        ...req.body,     // Overwrite with new data from request body
        id: userId       // Ensure ID remains the same
    };

    console.log("User updated:", users[index]);
    res.json(users[index]);
});

// 4. DELETE /users/:id (deleteUser)
app.delete('/users/:id', (req, res) => {
    const userId = req.params.id;
    const initialLength = users.length;
    
    // Filter out the user to delete
    users = users.filter(u => u.id !== userId);

    if (users.length === initialLength) {
        return res.status(404).json({ message: "User not found" });
    }
    
    console.log("User deleted:", userId);
    // Respond with 204 No Content for successful deletion
    res.status(204).send(); 
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});