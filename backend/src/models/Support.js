import mongoose from 'mongoose';
import { options } from './toJson.js';

// A member who supports a campaign or a solution.
const schema = new mongoose.Schema(
  {
    idea: { type: mongoose.ObjectId, ref: 'Idea', required: true },
    user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
  },
  options,
);
schema.index({ idea: 1, user: 1 }, { unique: true });

export const Support = mongoose.model('Support', schema);
