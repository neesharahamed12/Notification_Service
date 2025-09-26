// models/Designation.js
import mongoose from "mongoose";

const designationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  department: { type: String },
}, { timestamps: true });

const Designation = mongoose.model("Designation", designationSchema);
export default Designation;
