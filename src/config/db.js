// config/db.js
import { connect } from 'mongoose';

// mongoose.connection.useDB('your-database-name'); // If you want to specify a database name, otherwise it will use the one in the connection string

const connectDB = async () => {
  try {
    const conn = await connect("mongodb+srv://akkshay65_db_user:AhCcWaMOwTogbSxw@my-first-mongo-cluster.pfp6h5i.mongodb.net/?appName=my-first-mongo-cluster", {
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