const express = require('express');
const connectDB = require('./config/db');

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON for incoming requests
app.use(express.json());

// Routes
app.use('/api/videos', require('./routes/videoRoutes')); // Connect video routes

// Default Route
app.get('/', (req, res) => {
    res.send('Welcome to Manthan Backend!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});