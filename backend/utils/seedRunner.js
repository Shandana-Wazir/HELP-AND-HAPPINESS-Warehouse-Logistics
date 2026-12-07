import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { ensureDefaultSeedData } from './seedData.js';

const run = async () => {
  try {
    await connectDB();
    await ensureDefaultSeedData();
    console.log('Seed completed successfully.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

run();
