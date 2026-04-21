import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const checkAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const admin = await User.findOne({ email: 'admin@gmail.com' });
    if (admin) {
      console.log('Admin User Found:');
      console.log({
        name: admin.name,
        email: admin.email,
        isAdmin: admin.isAdmin
      });
    } else {
      console.log('Admin User NOT Found!');
    }
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

checkAdmin();
