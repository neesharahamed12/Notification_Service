import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
  title: { type: String, required: true },
  description: String,
  fabric: String,
  pattern: String,
  productDimension: String,
  border: String,
  design: String,
  cost_price: { type: Number, required: true },
  selling_price: { type: Number, required: true },
  min_selling_price: { type: Number, required: true },
  key: { type: String, required: true },
  productWeight: String,
  product_code: { type: String, required: true, unique: true },
  isDeleted: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },

  // ✅ Image array embedded here
  images: [
    {
      image: { type: String}, // filename or URL
      // title: { type: String, default: "" }, // optional
      isActive: { type: Boolean, default: true },
      isDeleted: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
