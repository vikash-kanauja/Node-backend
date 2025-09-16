// src/server.ts
import express, { Application } from 'express';
import mongoose from 'mongoose';
import http from 'http';
import dotenv from 'dotenv';

import connectDB from './config/db.js';       // Note the .js extension
import userRoutes from './routes/users.js';   // Note the .js extension

dotenv.config();

connectDB();

const app: Application = express();
const PORT: string | number = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/users', userRoutes);
app.get('/', (req, res) => res.send('API is running...'));

const server: http.Server = app.listen(PORT, () =>
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`)
);

const gracefulShutdown = (signal: string) => {
  console.log(`Received ${signal}. Starting graceful shutdown.`);
  server.close(() => {
    console.log('HTTP server closed.');
    mongoose.connection.close(false).then(() => {
      console.log('MongoDB connection closed.');
      process.exit(0);
    });
  });
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

process.on('unhandledRejection', (reason: any) => {
  console.error('Unhandled Rejection at:', reason.stack || reason);
  server.close(() => process.exit(1));
});