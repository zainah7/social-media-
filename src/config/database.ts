import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // MongoDB Atlas connection string
    // Replace with your actual connection string from MongoDB Atlas
    const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/social-api?retryWrites=true&w=majority';
    
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

export default connectDB;