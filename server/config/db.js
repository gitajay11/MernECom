import mongoose from 'mongoose';
import colors from 'colors';

const startInMemory = async () => {
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const mongod = await MongoMemoryServer.create({
    instance: { dbName: 'mern_ecommerce' },
  });
  const uri = mongod.getUri();
  const conn = await mongoose.connect(uri);
  console.log(
    `In-memory MongoDB started at ${uri}`.cyan.underline
  );
  console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);
  return mongod;
};

const connectDB = async () => {
  try {
    if (process.env.USE_MEMORY_DB === 'true' || !process.env.MONGO_URI) {
      await startInMemory();
      return;
    }
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);
  } catch (error) {
    console.error(`Error: ${error.message}`.red.underline.bold);
    if (process.env.NODE_ENV !== 'production') {
      console.log('Falling back to in-memory MongoDB...'.yellow);
      try {
        await startInMemory();
        return;
      } catch (e) {
        console.error(`In-memory fallback failed: ${e.message}`.red);
      }
    }
    process.exit(1);
  }
};

export default connectDB;
