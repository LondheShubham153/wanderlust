import mongoose from 'mongoose';
import { MONGODB_URI } from './utils.js';

export default async function connectDB() {
  try {
    // Await ensures proper error handling
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ Database connected: ${MONGODB_URI}`);

    const dbConnection = mongoose.connection;

    dbConnection.on('error', (err) => {
      console.error(`❌ Connection error: ${err.message}`);
    });

    return dbConnection; // return the connection so callers can use it
  } catch (err) {
    console.error(`❌ Failed to connect: ${err.message}`);
    process.exit(1); // exit only if connection fails
  }
}
