// seeders/productSeeder.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import ProductCategory from "../models/Category.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Optional: Clear existing data
    await Product.deleteMany();
    console.log("Old products removed");

    const categories = await ProductCategory.find();

    if (!categories.length) {
      console.log("No categories found. Seed categories first.");
      process.exit(1);
    }

    const sampleProducts = [];

    for (let i = 1; i <= 20; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];

      sampleProducts.push({
        category: category._id,
        title: `Sample Product ${i}`,
        description: `This is a sample description for Product ${i}.`,
        fabric: "Cotton",
        pattern: "Solid",
        product_dimension: "10x15",
        border: "Simple",
        design: "Floral",
        product_weight: `${Math.floor(Math.random() * 5) + 1}kg`,
        isDeleted: false,
        isActive: Math.random() > 0.3,
        product_code: `P-${1000 + i}`,
      });
    }

    await Product.insertMany(sampleProducts);
    console.log(`${sampleProducts.length} products inserted`);

    process.exit();
  } catch (err) {
    console.error("Seeder error:", err);
    process.exit(1);
  }
};

seedProducts();
