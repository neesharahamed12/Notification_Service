// models/Role.js
import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },    // e.g., admin, editor
  displayName: { type: String, required: true },           // e.g., "Administrator"
  permissions: [String],                                   // e.g., ['add_user', 'edit_user']
}, { timestamps: true });

const Role = mongoose.model('Role', roleSchema);
export default Role;
