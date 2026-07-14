require('dotenv').config();
const express = require('express');
const cors = require('cors');

const apiRoutes = require('./src/routes/index');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Built-in middleware for parsing JSON
app.use('/uploads', express.static('public/uploads'));

// Routes
app.use('/api', apiRoutes);

// Base route for testing
app.get('/', (req, res) => {
    res.send('MokaPOS Clone Backend is running!');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
