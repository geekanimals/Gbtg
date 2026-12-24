import mongoose from 'mongoose';
import { env } from './env.js';

mongoose.set('strictQuery', true);

export async function connectDatabase() {
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  // Unique rules (one account per email, one seat per person...) must exist before requests come in.
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
}

export const disconnectDatabase = () => mongoose.disconnect();
export const isDatabaseReady = () => mongoose.connection.readyState === 1;
