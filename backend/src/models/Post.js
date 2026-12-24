import mongoose from 'mongoose';
import { PROBLEM_IDS } from '../config/constants.js';
import { options } from './toJson.js';

export const POST_STATUSES = ['pending', 'approved', 'rejected'];

// A post in one of the ten groups. Others see it only after a check.
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
    group: { type: String, enum: PROBLEM_IDS, required: true, index: true },
    text: { type: String, required: true },
    place: { type: String, default: '' },
    file: { url: String, name: String, kind: { type: String, enum: ['photo', 'pdf'] } },
    status: { type: String, enum: POST_STATUSES, default: 'pending', index: true },
    checkedBy: String,
    checkedAt: Date,
  },
  options,
);

export const Post = mongoose.model('Post', schema);
