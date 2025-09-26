import Product from "../../models/Product.js";
import { buildProductQuery } from "../../utils/buildProductQuery.js";
import fs from "fs";
import path from "path";


// Create Product with embedded images
export const createProduct = async (req, res) => {
  try {
    const {
      category,
      vendor,
      title,
      description,
      fabric,
      pattern,
      productDimension,
      border,
      design,
      cost_price,
      selling_price,
      min_selling_price,
      key,
      productWeight,
      product_code
    } = req.body;

    // Map uploaded image files to image objects
    const images = req.files?.map((file) => ({
      image: file.filename,
      isActive: true,
      isDeleted: false,
      createdAt: new Date(),
      updatedAt: new Date()
    })) || [];

    // Create new product with images array
    const product = new Product({
      category,
      vendor,
      title,
      description,
      fabric,
      pattern,
      productDimension,
      border,
      design,
      cost_price,
      selling_price,
      min_selling_price,
      key,
      productWeight,
      product_code,
      images // ✅ embedded images
    });

    await product.save();

    res.status(201).json({ message: "Product created", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || "Server error" });
  }
};

export const deleteProductImage = async (req, res) => {
  const { id, imageName } = req.params;

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Remove image name from DB array
    product.images = product.images.filter((img) => img !== imageName);
    await product.save();

    // Remove file from disk (adjust path as needed)
    const imagePath = path.join("uploads/products", imageName);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    res.json({ message: "Image deleted successfully", images: product.images });
  } catch (err) {
    console.error("Image Delete Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// update product
const IMAGE_UPLOAD_DIR = path.join(process.cwd(), "uploads/product");
export const updateProduct = async (req, res) => {
  try {
    console.log(1)
    const productId = req.params.id;
    const product = await Product.findById(productId);

    if (!product) return res.status(404).json({ message: "Product not found" });

    const {
      title,
      description,
      category,
      vendor,
      isActive,
      fabric,
      pattern,
      product_dimension,
      border,
      design,
      product_weight,
      product_code
    } = req.body;

    // Update fields
    product.title = title;
    product.description = description;
    product.category = category;
    product.vendor = vendor;
    product.isActive = isActive;
    product.fabric = fabric;
    product.pattern = pattern;
    product.productDimension = product_dimension;
    product.border = border;
    product.design = design;
    product.productWeight = product_weight;
    product.product_code = product_code;

    // // Handle image updates
    // if (req.files && req.files.length > 0) {
    //   const newImageFilenames = req.files.map((file) => file.filename);

    //   // Optional: delete old images
    //   if (product.images && product.images.length > 0) {
    //     product.images.forEach((oldImg) => {
    //       const oldPath = path.join(IMAGE_UPLOAD_DIR, oldImg);
    //       if (fs.existsSync(oldPath)) {
    //         fs.unlinkSync(oldPath);
    //       }
    //     });
    //   }

    //   // Assign new images
    //   product.images = newImageFilenames;
    // }

  console.log("Step 2: req.files", req.files);

if (req.files && req.files.length > 0) {
  const newImageFilenames = req.files.map((file, i) => ({
    filename: file.filename,
    title: req.body.images?.[i]?.title || ""
  }));
  console.log("Step 3: newImageFilenames", newImageFilenames);
  
  // Delete old images
  // if (product.images && product.images.length > 0) {
  //   product.images.forEach((oldImg) => {
  //     if (oldImg?.filename) {
  //       const oldPath = path.join(IMAGE_UPLOAD_DIR, oldImg.filename);        
  //       if (fs.existsSync(oldPath)) {
  //         fs.unlinkSync(oldPath);
  //       }
  //     } 
  //   });
  // }

  product.images = newImageFilenames;
}


    await product.save();
    res.json({ message: "Product updated successfully", product });
  } catch (err) {
    console.error("Product Update Error:", err);
    res.status(500).json({ message: err.message || "Server error" });
  }
};


// Get Paginated Products
export const getProducts = async (req, res) => {
  try {
    let { page = 1, perPage = 10, search = "", category, vendor, status } = req.query;
    page = parseInt(page);
    perPage = parseInt(perPage);

    const query = buildProductQuery({ search, category, vendor, status });

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate("category")
      .populate("vendor")
      .skip((page - 1) * perPage)
      .limit(perPage)
      .sort({ createdAt: -1 });

    res.json({ products, total });
  } catch (err) {
    console.error("getProducts Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get All Products (No Pagination)
export const getAllProduct = async (req, res) => {
  try {
    const { search = "", category, vendor, status } = req.query;
    const query = buildProductQuery({ search, category, vendor, status });

    const products = await Product.find(query)
      .populate("category")
      .populate("vendor")
      .sort({ createdAt: -1 });

    res.json({ products });
  } catch (err) {
    console.error("getAllProduct Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get Single Product By ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error("getProductById Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// Soft Delete
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
