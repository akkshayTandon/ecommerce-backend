// models/User.js
import { Schema, model } from 'mongoose';
import { genSalt, hash, compare } from 'bcryptjs'; // For password hashing

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/\S+@\S+\.\S+/, 'is invalid'], // Basic email format validation
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6, // You can adjust this based on your security requirements
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Middleware to hash password before saving
userSchema.pre('save', async function () {
  // Only hash the password if it's modified or new
  if (!this.isModified('password')) {
    return;
  }

  // Generate salt and hash the password
  const salt = await genSalt(10);
  this.password = await hash(this.password, salt);

  // next(); // No need to call next() in async functions when using Mongoose 5.10+ with async/await
});

// Method to compare entered password with the hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await compare(enteredPassword, this.password);
};

// Creating the User model from the schema
const User = model('User', userSchema);

export default User;