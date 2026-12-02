// import { Router } from 'express';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './db.js';
import User from '../models/User.js';
import pkg from 'jsonwebtoken';

// const router = Router();

// Connect to MongoDB
connectDB();

const { sign } = pkg;

// --- Helper Function to Generate JWT ---
const generateToken = (id) => {
  return sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Token expires in 30 days
  });
};

// router.post('/admin-register', async (req, res) => {
    const registerAdmin = async () => {
    // const { name, email, password } = req.body;
    const name = 'Admin User 1';
    const email = 'adminuser1@gmail.com';
    const password = 'AdminUser@1';

    try {
        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            // return res.status(400).json({ message: 'User already exists' });
            console.log('Admin user already exists');
            return;
        }

        // Optional: Validate password complexity
        if (password.length < 6) {
            // return res.status(400).json({ message: 'Password must be at least 6 characters long' });
            console.log('Password must be at least 6 characters long');
            return;
        }

        // Create new user
        const user = await User.create({
            name,
            email,
            password, // Password will be hashed by the pre-save middleware
            role: 'admin', // Set role to 'admin'
        });

        // Respond with user details and token
        if (user) {
            // res.status(201).json({
            //     _id: user._id,
            //     name: user.name,
            //     email: user.email,
            //     role: user.role,
            //     token: generateToken(user._id),
            // });
            console.log('Admin user created successfully');
            console.log({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            // res.status(400).json({ message: 'Invalid user data' });
            console.log('Invalid user data');
        }
    } catch (error) {
        console.error('Admin Registration Error:', error);
        // res.status(500).json({ message: 'Server Error during admin registration' });
    }
};

const run = async () => {
  await connectDB();   // 🔥 THIS is the fix
  await registerAdmin();
  process.exit();
};

run();

// --- @desc   admin registration ---
// --- @route  POST /api/auth/admin-register ---
// --- @access Private (Consider restricting this in production) ---

// router.post('/admin-register', async (req, res) => {
//     const { name, email, password } = req.body;

//     try {
//         // Check if user already exists
//         const userExists = await User.findOne({ email });
//         if (userExists) {
//             return res.status(400).json({ message: 'User already exists' });
//         }

//         // Optional: Validate password complexity
//         if (password.length < 6) {
//             return res.status(400).json({ message: 'Password must be at least 6 characters long' });
//         }

//         // Create new user
//         const user = await User.create({
//             name,
//             email,
//             password, // Password will be hashed by the pre-save middleware
//             role: 'admin', // Set role to 'admin'
//         });

//         // Respond with user details and token
//         if (user) {
//             res.status(201).json({
//                 _id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role,
//                 token: generateToken(user._id),
//             });
//         } else {
//             res.status(400).json({ message: 'Invalid user data' });
//         }
//     } catch (error) {
//         console.error('Admin Registration Error:', error);
//         res.status(500).json({ message: 'Server Error during admin registration' });
//     }
// });