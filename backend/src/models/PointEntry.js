import mongoose from 'mongoose';
import { options } from './toJson.js';

// Every point has a line here with its reason. Totals and the leaderboard come from this list.
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
    submission: { type: mongoose.ObjectId, ref: 'Submission', required: true, unique: true },
    points: { type: Number, required: true },
    reason: { type: String, required: true },
  },
  options,
);
schema.index({ createdAt: -1 });

export const PointEntry = mongoose.model('PointEntry', schema);
