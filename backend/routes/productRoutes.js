import express from "express";
import  publicLimiter  from "../middleware/limiters.js";

import {
  createProduct,
  updateProduct,
  getProducts,
  getProductById,
  getAllProduct,
  deleteProduct,
  deleteProductImage
} from "../controllers/admin/productController.js";
import { uploadImages } from "../middleware/multer.js";
import {
  getPublic ,
} from "../controllers/public/productController.js";


const router = express.Router();

// ✅ Rate Limiter for public route

// router.post("/", createProduct);
router.post("/",uploadImages, createProduct);
router.put("/:id", uploadImages,updateProduct);
router.get("/", getProducts);
router.get("/all", getAllProduct);
// router.get("/:id", getProductById);
router.delete("/delete/:id", deleteProduct);

router.delete('/:id/image/:imageName', deleteProductImage);

//public apis
router.get("/getPublic", publicLimiter,getPublic);

export default router;
