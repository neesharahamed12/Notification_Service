import mongoose from "mongoose";


const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: true,
    },

    designation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Designation',
    },

    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },

    token: { type: String },
    ipAddress: { type: String },
    lastLoginAt: { type: Date },
    wrongAttempts: { type: Number, default: 0 },

    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
  },
  { timestamps: true }
);

// module.exports = mongoose.model('Admin', adminSchema);
const Admin = mongoose.model("Admin", adminSchema);
export default Admin;

