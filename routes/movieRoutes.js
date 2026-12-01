const express = require('express');

// Import the controller functions using object destructuring.
const {
    searchMovies,
    getMovieDetails
} = require('../controllers/movieController.js');

// Create a modular Express router.
const router = express.Router();

// Associate each GET request with its controller function.
router.get('/search', searchMovies);
router.get('/movies/:id', getMovieDetails);

// Make the router available to server.js.
module.exports = router;