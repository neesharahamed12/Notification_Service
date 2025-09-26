// seeders/vendorSeeder.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Vendor from "../models/Vendor.js";

dotenv.config();

// 1. Connect to MongoDB
mongoose.connect(process.env.MONGO_URI);

// 2. Dummy vendor data
const vendors = [
  {
    name: "Alpha Supplies",
    mobile: "9876543210",
    email: "alpha@example.com",
    address: "123 Market St",
    isActive: true,
  },
  {
    name: "Beta Traders",
    mobile: "9123456780",
    email: "beta@example.com",
    address: "456 Commerce Ave",
    isActive: false,
  },
  {
    name: "Gamma Wholesale",
    mobile: "9988776655",
    email: "gamma@wholesale.com",
    address: "789 Warehouse Rd",
    isActive: true,
  },
];

// 3. Import vendors to DB
const seedVendors = async () => {
  try {
    await Vendor.deleteMany(); // Optional: clean before seeding
    const created = await Vendor.insertMany(vendors);
    console.log(`✅ Seeded ${created.length} vendors`);
    process.exit();
  } catch (error) {
    console.error("❌ Vendor seeding failed:", error);
    process.exit(1);
  }
};

seedVendors();
