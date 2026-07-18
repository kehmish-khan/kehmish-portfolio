const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServer = null;

const connectDB = async () => {
  const useMemory =
    process.env.USE_MEMORY_DB === 'true' ||
    process.env.MONGODB_URI === 'memory';

  if (useMemory) {
    memoryServer = await MongoMemoryServer.create();
    const uri = memoryServer.getUri();
    await mongoose.connect(uri);
    console.log('MongoDB Memory Server connected');
    return;
  }

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (err) {
    console.warn('Local MongoDB unavailable, falling back to in-memory database...');
    console.warn(err.message);
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.log('MongoDB Memory Server connected (fallback)');
  }
};

module.exports = connectDB;
