import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Admin from '../models/Admin.js';

/**
 * Secure CLI script to create or update the initial Admin account.
 * Prevents insecure public admin registration endpoints.
 *
 * Usage:
 *   Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD in backend/.env and run:
 *   npm run create-admin
 */
const run = async () => {
  try {
    const name = (process.env.ADMIN_NAME || 'Justina Han').trim();
    const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD || '';

    if (!email || password.length < 8) {
      console.error(
        'Error: ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) must be set in backend/.env.'
      );
      process.exit(1);
    }

    await connectDB();

    const passwordHash = await Admin.hashPassword(password);
    const existing = await Admin.findOne({ email });

    if (existing) {
      existing.name = name;
      existing.passwordHash = passwordHash;
      existing.role = 'superadmin';
      existing.isActive = true;
      await existing.save();
      console.log(`Updated existing superadmin account: ${email}`);
    } else {
      await Admin.create({
        name,
        email,
        passwordHash,
        role: 'superadmin',
        isActive: true,
      });
      console.log(`Created new superadmin account: ${email}`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Failed to setup admin:', err.message);
    process.exit(1);
  }
};

run();
