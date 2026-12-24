import mongoose from 'mongoose';
import { PROBLEM_IDS } from '../config/constants.js';
import { options } from './toJson.js';

export const IDEA_KINDS = ['campaign', 'solution', 'blog'];
export const IDEA_STATUSES = ['pending', 'approved', 'returned'];

// What a member writes for the website: a campaign to start, a solution to a problem or a blog.
// Campaigns and solutions have their own page after a check; a blog becomes a news article.
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
    kind: { type: String, enum: IDEA_KINDS, required: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    problem: { type: String, enum: PROBLEM_IDS, required: true },
    text: { type: String, required: true },
    place: { type: String, default: '' },
    help: { type: String, default: '' }, // what it needs from others
    photo: { type: String, default: '' }, // address of the picture
    status: { type: String, enum: IDEA_STATUSES, default: 'pending', index: true },
    reason: { type: String, default: '' },
    article: { type: mongoose.ObjectId }, // the news article made from a blog
    checkedBy: String,
    checkedAt: Date,
  },
  options,
);

export const Idea = mongoose.model('Idea', schema);
