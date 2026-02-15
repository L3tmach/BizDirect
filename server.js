'use strict';

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Basic route for the business directory API
app.get('/api/businesses', (req, res) => {
    res.status(200).send({ message: 'Welcome to the Business Directory API!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
