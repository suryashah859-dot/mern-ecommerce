 import mongoose from 'mongoose';

let connection;

export async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing.');

  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI).catch((error) => {
      connection = undefined;
      throw error;
    });
  }

  return connection;
}