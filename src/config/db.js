// config/db.js
import { connect } from 'mongoose';
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables from .env file

// mongoose.connection.useDB('your-database-name'); // If you want to specify a database name, otherwise it will use the one in the connection string

const connectDB = async () => {
  try {
    const conn = await connect(process.env.MONGODB_URI, {
      // Options to avoid deprecation warnings
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
      // useCreateIndex is deprecated, use index: true in schema definition instead
      // useFindAndModify: false is deprecated, use findOneAndUpdate/deleteOne etc. directly
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;