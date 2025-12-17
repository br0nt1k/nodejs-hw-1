import mongoose from 'mongoose';
import { env } from '../utils/env.js';

export const connectMongoDB = async () => {
  try {
    const user = env('MONGODB_USER');
    const password = env('MONGODB_PASSWORD');
    const url = env('MONGODB_URL');
    const dbName = env('MONGODB_DB');

    const DB_HOST = `mongodb+srv://${user}:${password}@${url}/${dbName}?retryWrites=true&w=majority`;
    await mongoose.connect(DB_HOST);
    console.log('✅ MongoDB connection established successfully');
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
  }
};
