import mongoose from 'mongoose';
import { mongoUri } from './env.js';

async function connectDatabase() {
  if (!mongoUri) return;
  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
}

export default connectDatabase;
