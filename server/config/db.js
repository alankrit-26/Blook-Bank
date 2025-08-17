import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    console.log("🔍 MONGO_URL from env:", process.env.MONGO_URL); 
    await mongoose.connect(process.env.MONGO_URL);
    console.log(`Connected to MongoDB: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
  }
};


export default connectDB;
