import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URI || process.env.mongouri || process.env.mongodb_uri;
    
    if (!mongoURI) {
      throw new Error("MONGO_URI is missing. Please add it to your Environment Variables in the project dashboard.");
    }

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
      socketTimeoutMS: 30000,
      maxPoolSize: 10,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`DB Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;