import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from './models/Doctor.js';

dotenv.config();

const updateDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const res = await Doctor.updateMany({}, { isApproved: true });
    console.log(`Updated ${res.modifiedCount} doctors`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

updateDoctors();
