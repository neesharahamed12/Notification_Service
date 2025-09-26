// seeders/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Role from "../models/Role.js";
import Designation from "../models/Designation.js";

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  await Role.deleteMany(); // Optional: Clear old data
  await Designation.deleteMany();

  await Role.insertMany([
    { name: 'superadmin', displayName: 'Super Admin' },
    { name: 'admin', displayName: 'Admin' },
    { name: 'editor', displayName: 'Editor' },
  ]);


  await Designation.insertMany([
  { name: 'Manager', department: 'HR' },
  { name: 'Support', department: 'Customer Service' },
  { name: 'HR', department: 'HR' },
]);


  console.log("Seeding done ✅");
  mongoose.disconnect();
};

seed();
