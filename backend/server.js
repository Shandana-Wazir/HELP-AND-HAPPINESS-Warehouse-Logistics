import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { ensureDefaultSeedData } from './utils/seedData.js';

const PORT = Number(process.env.PORT || 5000);

const startServer = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    if (!mongoUri && process.env.NODE_ENV !== 'production') {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      const memServer = await MongoMemoryServer.create();
      mongoUri = memServer.getUri();
      console.warn(
        '[DEV PREVIEW] MONGO_URI not set in backend/.env — running ephemeral MongoDB in memory. Configure MONGO_URI in backend/.env for persistent storage.'
      );
    }

    await connectDB(mongoUri);
    console.log('MongoDB connected successfully.');

    await ensureDefaultSeedData();
    console.log('Database content verified.');

    app.listen(PORT, () => {
      console.log(`HELP AND HAPPINESS API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();
