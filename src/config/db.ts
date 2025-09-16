// src/config/db.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const dbURI: string | undefined = process.env.MONGO_URI;

const connectDB = async (): Promise<void> => {
  if (!dbURI) {
    console.error('MongoDB connection string (MONGODB_URI) is not defined in your .env file.');
    process.exit(1);
  }

  try {
    await mongoose.connect(dbURI);
    console.log('MongoDB connected successfully.');
  } catch (err) {
    if (err instanceof Error) {
        console.error('MongoDB connection error:', err.message);
    } else {
        console.error('An unknown error occurred during MongoDB connection');
    }
    process.exit(1);
  }
};

// --- Connection Event Listeners ---

// Fired when the connection is successfully made
mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${mongoose.connection.name}`);
});

// Fired when an error occurs on the connection
mongoose.connection.on('error', (err) => {
  console.error(`Mongoose connection error: ${err}`);
});

// Fired when the connection is lost
mongoose.connection.on('disconnected', () => {
  console.warn('Mongoose disconnected from DB.');
});

// Fired when your application process is terminating
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Mongoose connection closed due to application termination.');
  process.exit(0);
});

export default connectDB;