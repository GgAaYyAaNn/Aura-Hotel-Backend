import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const testUserQuery = async () => {
    try {
        console.log('Connecting to DB...');
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log('Connected. Querying user...');
        
        const start = Date.now();
        const user = await User.findOne({ email: 'oshan@gmail.com' });
        console.log(`Query time: ${Date.now() - start}ms`);
        console.log('User found:', user ? 'Yes' : 'No');
        
        process.exit(0);
    } catch (err) {
        console.error('ERROR:', err);
        process.exit(1);
    }
};

testUserQuery();
