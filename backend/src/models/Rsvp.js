import mongoose from 'mongoose';
import { options } from './toJson.js';

const schema = new mongoose.Schema(
  {
    eventSlug: { type: String, required: true },
    user: { type: mongoose.ObjectId, ref: 'User', index: true }, // when they were logged in
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    organisation: { type: String, default: '' },
  },
  options,
);
schema.index({ eventSlug: 1, email: 1 }, { unique: true }); // one seat per email

export const Rsvp = mongoose.model('Rsvp', schema);
