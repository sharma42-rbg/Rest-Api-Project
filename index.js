
const express = require('express');
const app = express();
const port = 3000;

// In-memory data store
let users = [
    {
        "id": "1",
        "firstName": "Anshika",
        "lastName": "Agarwal",
        "hobby": "Teaching"
    },
    {
        "id": "2",
        "firstName": "John",
        "lastName": "Doe",
        "hobby": "Gardening"
    }
];

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to log request details
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Validation middleware for POST and PUT requests
const validateUser = (req, res, next) => {
    const { firstName, lastName } = req.body;
    if (!firstName || !lastName) {
        return res.status(400).json({ message: 'First name and last name are required.' });
    }
    next();
};

// --- Routes ---

// GET /users – Fetch the list of all users
app.get('/users', (req, res) => {
    res.status(200).json(users);
});

// GET /users/:id – Fetch details of a specific user by ID
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({ message: 'User not found.' });
    }
});

// POST /user – Add a new user
app.post('/user', validateUser, (req, res) => {
    const newUser = {
        id: String(Date.now()), // Simple way to generate a unique ID
        ...req.body
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT /user/:id – Update details of an existing user
app.put('/user/:id', validateUser, (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id);
    if (index !== -1) {
        users[index] = { ...users[index], ...req.body };
        res.status(200).json(users[index]);
    } else {
        res.status(404).json({ message: 'User not found.' });
    }
});

// DELETE /user/:id – Delete a user by ID
app.delete('/user/:id', (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id);
    if (index !== -1) {
        users.splice(index, 1);
        res.status(200).json({ message: 'User deleted successfully.' });
    } else {
        res.status(404).json({ message: 'User not found.' });
    }
});


// --- Server ---

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
