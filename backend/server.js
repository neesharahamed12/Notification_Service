

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import './models/Role.js';
import './models/Designation.js';

//swagger
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";

//public path
import publicProductRoutes from "./routes/public/productRoutes.js";
import { fileURLToPath } from "url";
import path from "path";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(cors());
app.use(express.json());

// Setup __dirname in ES Modules
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//**************Swagger  */

// Swagger definition
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'My API Documentation',
    version: '1.0.0',
    description: 'This is a sample API documentation using Swagger',
  },
  servers: [
    {
      url: 'http://localhost:5000',
    },
  ],
};

// Options for swagger-jsdoc
const options = {
  swaggerDefinition,
  apis: ['./routes/*.js'], // Path to your route files with comments
};

// Initialize swagger-jsdoc
const swaggerSpec = swaggerJsdoc(options);

// Use Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Sample route
app.get('/hello', (req, res) => {
  res.send('Hello World!');
});
//**************Swagger  */


// Make uploads folder publicly accessible
// app.use("/uploads", express.static("uploads"));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


app.get("/", (req, res) => res.send("API Running"));

// Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
app.use("/api/public-product", publicProductRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




