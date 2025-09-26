import mongoose from "mongoose";

const ProductImageSchema = new mongoose.Schema(
  {
    product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    // title: { type: String, default: "" },
    image: { type: String, required: true }, // image filename or URL
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("ProductImage", ProductImageSchema);
