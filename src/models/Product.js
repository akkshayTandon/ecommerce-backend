// models/Product.js
import { Schema, model } from 'mongoose';

const productSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide product name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide product description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide product price'],
    min: 0,
  },
  countInStock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  imageUrl: {
    type: String,
    required: false, // Optional for now, can be added later
    match: [/^https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp|svg)$/i, 'Please provide a valid image URL'], // Basic URL validation
  },
  category: {
    type: String,
    required: [true, 'Please provide product category'],
    trim: true,
    index: true, // Adding an index for search optimization
  },
  brand: {
    type: String,
    required: [true, 'Please provide product brand'],
    trim: true,
    index: true, // Adding an index for search optimization
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  numReviews: {
    type: Number,
    default: 0,
    min: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create the Product model using the schema
const Product = model('Product', productSchema);

export default Product;