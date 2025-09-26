import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "../models/Admin.js"; // Adjust path if needed

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // Update your Mongo URI if needed

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new Admin({
      name: "Super Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "682b6ee9c887ce4286a54af0",        // Use valid Role ID from your Role collection
      designation: "682b6ee9c887ce4286a54af4", // Use valid Designation ID
      isActive: true,
    });

    await admin.save();
    console.log("✅ Admin created successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Error creating admin:", err.message);
    process.exit(1);
  }
};

createAdmin();
// for run this file- 
// node scripts/createAdmin.js