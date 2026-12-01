// Load environment variables before importing routes
require('dotenv').config();

const express = require('express');
const movieRoutes = require('./routes/movieRoutes.js');

// Initialize the Express application
const app = express();
const PORT = process.env.PORT || 3001;

// Mount the movie router under the /api prefix
app.use('/api', movieRoutes);

// Start the server and listen for incoming requests
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});