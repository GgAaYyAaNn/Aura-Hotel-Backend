import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    const adminEmail = 'admin@gmail.com';
    const adminPassword = 'admin@123';

    const userExists = await User.findOne({ email: adminEmail });

    if (userExists) {
      console.log('Admin user already exists. Updating password and ensuring admin status...');
      userExists.password = adminPassword;
      userExists.isAdmin = true;
      await userExists.save();
    } else {
      console.log('Creating new admin user...');
      await User.create({
        name: 'System Admin',
        email: adminEmail,
        password: adminPassword,
        isAdmin: true,
      });
    }

    console.log('Admin user seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
