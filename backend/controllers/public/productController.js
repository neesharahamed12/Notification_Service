import Product from "../../models/Product.js";
import mongoose from "mongoose";

export const getPublic = async (req, res) => {

  try {
    const { search = "", category = "", limit = 6 } = req.query;

    const query = {
      isDeleted: false,
      isActive: true,
    };

    if (category && mongoose.Types.ObjectId.isValid(category)) {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const products = await Product.find(query)
      .populate("category")
      .limit(Number(limit))
      .sort({ added_date: -1 });

    const total = await Product.countDocuments(query);

    res.json({ products, total });
  } catch (err) {
    console.error("getPublic error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
