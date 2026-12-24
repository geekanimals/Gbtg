import mongoose from 'mongoose';
import { options } from './toJson.js';

// active: gets the newsletter. waiting: has not pressed the link in the first email yet.
// Neither of them: left the list.
const schema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    active: { type: Boolean, default: true },
    waiting: { type: Boolean, default: false },
    mailedAt: { type: Date, select: false }, // the last email about joining
    // The secret in the links for confirming and leaving.
    unsubscribeKey: { type: String, required: true, unique: true, select: false },
  },
  options,
);

export const Subscriber = mongoose.model('Subscriber', schema);
