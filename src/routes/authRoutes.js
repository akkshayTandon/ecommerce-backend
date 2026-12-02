// routes/authRoutes.js
import { Router } from 'express';

import User from '../models/User.js';
import pkg from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';

const router = Router();
const { sign } = pkg;

// --- Helper Function to Generate JWT ---
const generateToken = (id) => {
  return sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Token expires in 30 days
  });
};

// --- @desc   Register User ---
// --- @route  POST /api/auth/register ---
// --- @access Public ---
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Optional: Validate password complexity
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password, // Password will be hashed by the pre-save middleware
      role: 'user', // Default role is 'user'
    });

    // Respond with user details and token
    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ message: 'Server Error during registration' });
  }
});

// --- @desc   Login User ---
// --- @route  POST /api/auth/login ---
// --- @access Public ---
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check for user email
    const user = await User.findOne({ email });

    // Check if user exists and compare passwords
    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server Error during login' });
  }
});


// --- @desc   admin login ----
// --- @route  POST /api/auth/admin-login ---
// --- @access Public ---

router.post('/admin-login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && user.role === 'admin' && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Admin Login Error:', error);
    res.status(500).json({ message: 'Server Error during admin login' });
  }
});

// router.post('/logout', (req, res) => {
//   // For JWT-based authentication, logout is typically handled on the client side by deleting the token.
//   // However, you can implement token blacklisting on the server if needed.
//   res.json({ message: 'Logout successful (client should delete token)' });
// });

export default router;