import mongoose from 'mongoose';
import { options } from './toJson.js';

export const SUBMISSION_STATUSES = ['pending', 'approved', 'returned'];

// Proof that a member posted for a task.
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
    taskSlug: { type: String, required: true },
    taskTitle: { type: String, required: true },
    problem: String,
    points: { type: Number, required: true }, // the task's points on the day it was posted
    place: { type: String, required: true },
    doneOn: { type: Date, required: true },
    note: { type: String, default: '' },
    photo: { type: String, default: '', select: false }, // storage key, only served after a login check
    hasPhoto: { type: Boolean, default: false },
    status: { type: String, enum: SUBMISSION_STATUSES, default: 'pending', index: true },
    reason: { type: String, default: '' },
    checkedBy: String,
    checkedAt: Date,
  },
  options,
);

// A member can have only one proof of the same task waiting for a check.
schema.index(
  { user: 1, taskSlug: 1 },
  { unique: true, partialFilterExpression: { status: 'pending' } },
);

export const Submission = mongoose.model('Submission', schema);
