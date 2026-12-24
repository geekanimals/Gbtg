import mongoose from 'mongoose';
import { POST_STATUSES } from './Post.js';
import { options } from './toJson.js';

// An answer under a group post.
const schema = new mongoose.Schema(
  {
    post: { type: mongoose.ObjectId, ref: 'Post', required: true, index: true },
    user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
    text: { type: String, required: true },
    status: { type: String, enum: POST_STATUSES, default: 'pending', index: true },
    checkedBy: String,
    checkedAt: Date,
  },
  options,
);

export const Comment = mongoose.model('Comment', schema);
