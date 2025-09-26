import express from "express";
import cors from "cors";
import { corsOptions } from "../../middleware/corsOptions.js";
import  publicLimiter  from "../../middleware/limiters.js";
import {
  getPublic ,
} from "../../controllers/public/productController.js";

const router = express.Router();

//public apis
router.get("/get",cors(corsOptions), publicLimiter,getPublic);
// router.get("/get",publicLimiter,getPublic);

export default router;
