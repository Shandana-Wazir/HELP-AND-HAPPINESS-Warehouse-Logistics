import mongoose from 'mongoose';

/**
 * Connect to MongoDB using MONGO_URI from environment variables.
 */
export const connectDB = async (uri = process.env.MONGO_URI) => {
  if (!uri) {
    throw new Error(
      'MONGO_URI is not configured. Please set MONGO_URI in backend/.env to connect to MongoDB.'
    );
  }

  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri);
  return conn;
};

export default connectDB;
