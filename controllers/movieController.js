const axios = require('axios');

// Shared base URL for all requests to the OMDb API.
const BASE_URL = 'https://www.omdbapi.com/';

// Controller for GET /api/search?title=batman
async function searchMovies(req, res) {

    // Retrieve the title from the incoming URL's query parameters.
    const title = req.query.title;

    // Verify that title exists and is a string before using trim().
    // A missing query parameter would return undefined.
    if (typeof title !== 'string') {
        return res.status(400).json({
            error: 'Title query parameter is required'
        });
    }

    // trim() removes surrounding whitespace.
    // This prevents empty or whitespace-only searches.
    if (title.trim() === '') {
        return res.status(400).json({
            error: 'Title query parameter is required'
        });
    }

    try {
        // OMDb defines "s" as its search-by-title parameter.
        // The API key is retrieved securely from our .env file
        // through process.env rather than being hardcoded.
        const params = {
            s: title,
            apikey: process.env.OMDB_API_KEY
        };

        // Axios converts params into URL query parameters.
        // { params } is shorthand for { params: params }.
        const response = await axios.get(BASE_URL, { params });

        // Extract the actual data from the Axios response object.
        const data = response.data;

        // OMDb can return HTTP 200 even when no movie is found.
        // Response is an OMDb property containing a string,
        // rather than a Boolean value.
        if (data.Response === 'False') {
            return res.status(404).json({
                error: data.Error
            });
        }

        // Search is the OMDb property containing the movie array.
        // Return only the matching movies rather than the entire response.
        res.json(data.Search);

    } catch (error) {
        // Handle failed external API requests.
        res.status(500).json({
            error: 'Unable to retrieve movies'
        });
    }
}

// Controller for GET /api/movies/:id
async function getMovieDetails(req, res) {

    // Retrieve the IMDb ID from the dynamic route parameter.
    const id = req.params.id;

    try {
        // OMDb defines "i" as its IMDb ID parameter.
        // Unlike "s", which searches for multiple movies,
        // "i" retrieves information about a specific movie.
        const params = {
            i: id,
            apikey: process.env.OMDB_API_KEY
        };

        const response = await axios.get(BASE_URL, { params });
        const data = response.data;

        // Check for an unsuccessful OMDb response.
        if (data.Response === 'False') {
            return res.status(404).json({
                error: data.Error
            });
        }

        // Return the complete movie details object.
        res.json(data);

    } catch (error) {
        res.status(500).json({
            error: 'Unable to retrieve movie details'
        });
    }
}

// Export both controller functions as an object.
// movieRoutes.js imports these functions using destructuring.
module.exports = {
    searchMovies,
    getMovieDetails
};