import mongoose from 'mongoose';
import { options } from './toJson.js';

// Who in the team changed what, and when.
const schema = new mongoose.Schema(
  { by: String, action: String, target: String, details: String },
  options,
);

export const AuditEntry = mongoose.model('AuditEntry', schema);
