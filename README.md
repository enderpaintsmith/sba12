# SBA 12 — Movie Finder API

## Overview

A RESTful API built with Node.js and Express that allows
users to search for movies by title and retrieve movie
details using an IMDb ID.

The application communicates with the OMDb API using
Axios, validates user input, and returns movie data
in JSON format.

This project was completed as part of the Per Scholas
Software Development program.

## Features

- Search for movies by title.
- Retrieve movie details by IMDb ID.
- Make requests to an external API using Axios.
- Validate user input and handle errors.
- Secure API credentials using environment variables.
- Organize routing and controller logic into separate files.

## Built With

- JavaScript
- Node.js
- Express.js
- Axios
- dotenv
- OMDb API
- Git and GitHub

## RESTful Architecture

This project demonstrates several REST principles:

- Client-server separation.
- Stateless HTTP requests.
- A uniform interface using GET requests and resource-based endpoints.
- Consistent JSON responses.

## Project Structure

```text
sba12/
├── controllers/
│   └── movieController.js
├── routes/
│   └── movieRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/enderpaintsmith/sba12.git
cd sba12
```

Install dependencies:

```bash
npm install
```

Obtain a free API key from [OMDb](https://www.omdbapi.com/apikey.aspx).

Create a `.env` file in the root directory and add your API key:

```env
OMDB_API_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

Or run the server normally:

```bash
npm start
```

The server runs at http://localhost:3001.

## API Endpoints

### Search by Title

`GET /api/search?title=batman`

Returns an array of movies matching the search title
using OMDb's `s` parameter.

Example: http://localhost:3001/api/search?title=batman

### Search by IMDb ID

`GET /api/movies/:id`

Returns detailed information about a specific movie
using OMDb's `i` parameter.

Example: http://localhost:3001/api/movies/tt0372784

## Error Handling

Both controllers use `try...catch` blocks to handle
failed API requests.

HTTP status codes used in this project:

- `200` — Successful request.
- `400` — Missing or invalid search title.
- `404` — Unsuccessful OMDb response, including movies not found.
- `500` — External API request failure.

Errors are returned in JSON format.

## Testing

The following scenarios were successfully tested locally:

- Searching for movies by title.
- Retrieving movie details by IMDb ID.
- Submitting a request without a title.
- Submitting an empty title.
- Searching for a nonexistent movie.

## Security

The API key is stored in a local `.env` file rather than
being hardcoded into the application.

Both `.env` and `node_modules` are excluded from version
control using `.gitignore`.

External API requests use HTTPS.

## Documentation and Learning Resources

### RESTful Architecture and HTTP

- [IBM — What is REST?](https://www.ibm.com/think/topics/rest-apis)
- [MDN — HTTP Request Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [MDN — HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

### Node.js and Project Configuration

- [npm init](https://docs.npmjs.com/cli/commands/npm-init)
- [npm pkg](https://docs.npmjs.com/cli/commands/npm-pkg)
- [Node.js — Environment Variables](https://nodejs.org/api/environment_variables.html)
- [Node.js — Watch Mode](https://nodejs.org/api/cli.html#--watch)
- [Node.js — CommonJS Modules](https://nodejs.org/api/modules.html)
- [Node.js — ECMAScript Modules](https://nodejs.org/api/esm.html)
- [Node.js — Package Type Configuration](https://nodejs.org/api/packages.html#type)
- [dotenv](https://www.npmjs.com/package/dotenv)

### Git and Secure Configuration

- [Git Ignore](https://git-scm.com/docs/gitignore)
- [Git Check Ignore](https://git-scm.com/docs/git-check-ignore)

### Express and Routing

- [Express — Routing](https://expressjs.com/en/guide/routing.html)
- [Express — Router](https://expressjs.com/en/5x/api.html#router)
- [Express — Application Mounting](https://expressjs.com/en/5x/api.html#app.use)
- [Express — Request Object](https://expressjs.com/en/5x/api.html#req)
- [Express — Response Object](https://expressjs.com/en/5x/api.html#res)

### Axios and External API Requests

- [Axios — Introduction](https://axios-http.com/docs/intro)
- [Axios — Request Configuration](https://axios-http.com/docs/req_config)
- [Axios — Response Schema](https://axios-http.com/docs/res_schema)
- [Axios — Error Handling](https://axios-http.com/docs/handling_errors)

### JavaScript

- [MDN — Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [MDN — Logical OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)
- [MDN — Object Initializer and Property Shorthand](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [MDN — typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
- [MDN — String.trim()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim)
- [MDN — Async Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [MDN — try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)

### External API

- [OMDb — API Documentation and Query Parameters](https://www.omdbapi.com/)
- [OMDb — API Key Registration](https://www.omdbapi.com/apikey.aspx)

## Author

Daniel Birnbaum

- [GitHub](https://github.com/enderpaintsmith)
- [LinkedIn](https://www.linkedin.com/in/danielalexanderbirnbaum/)