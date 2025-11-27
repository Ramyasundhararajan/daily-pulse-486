# Express API Server

A production-ready Node.js Express API server with MongoDB integration.

## Features

- **Express.js** - Fast, unopinionated web framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **Security** - Helmet.js for security headers
- **CORS** - Cross-Origin Resource Sharing enabled
- **Logging** - Morgan HTTP request logger
- **Error Handling** - Centralized error handling middleware
- **Environment Configuration** - dotenv for environment variables

## Project Structure

```
src/
├── controllers/     # Request handlers
├── models/         # Mongoose models
├── routes/         # Express routes
├── middleware/     # Custom middleware
└── web.js         # Main application file
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your configuration
5. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)

## API Endpoints

- `GET /health` - Health check endpoint

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (to be implemented)

## License

ISC