// Import necessary modules 
import express, { json } from 'express';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import cartRoutes from './src/routes/cartRoutes.js';
import morgan from 'morgan'; // For logging HTTP requests (optional, but useful for development)
import dotenv from 'dotenv'; // For loading environment variables from .env file
import cors from 'cors'; // For enabling CORS (Cross-Origin Resource Sharing)

// Load environment variables from .env file 
dotenv.config();

// Define allowed origins (your deployed frontend URL)
const allowedOrigins = [
  'https://your-frontend-domain.vercel.app', // Replace with your Vercel URL
  'https://your-frontend-domain.netlify.app', // If using Netlify
  'http://localhost:5173', // For local development with Vite
  'http://localhost:3000', // For local development with CRA
  'http://localhost:5000', // If you want to allow requests from the backend itself (optional)
];

const app = express();

const PORT = process.env.PORT || 5000;  // Use environment variable or default to 5000  

// Connect to MongoDB
connectDB();

// Middleware 
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev')); // Log HTTP requests in development 
}

// Configure CORS to allow requests from the frontend
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true, // If you are using cookies or sessions
}));

// Middleware to parse JSON request bodies 
app.use(json());

// Mount Routes
app.use('/api/auth', authRoutes); // Mount auth routes under /api/auth
app.use('/api/products', productRoutes); // Mount product routes under /api/products
app.use('/api/cart', cartRoutes); // Mount cart routes under /api/cart

// Basic route for testing 
app.get('/', (req, res) => {
    res.send('Welcome to the E-commerce Backend API!');
});

// --- Error Handling Middleware --- 
const errorHandler = (err, req, res, next) => {
    // Log the error for server-side debugging   
    console.error(`Error: ${err.name}: ${err.message} - ${req.originalUrl}`);
    // Determine status code and message   
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode; 
    let message = err.message;

    // Handle specific Mongoose errors   
    if (err.name === 'CastError' && err.kind === 'ObjectId') {
        statusCode = 400;
        message = 'Resource not found (Invalid ID)';
    }
    if (err.code === 11000) {
        // MongoDB duplicate key error     
        statusCode = 400;
        const field = Object.keys(err.keyValue)[0];
        message = `Duplicate field value entered for ${field}`;
    }
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(val => val.message).join(', ');
    }
    // Send response   
    res.status(statusCode).json({
        message: message,
        // Optionally include stack trace in development environment     
        stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    });
};

app.use(errorHandler);

// Start the server 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});