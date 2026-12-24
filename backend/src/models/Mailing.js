import mongoose from 'mongoose';
import { options } from './toJson.js';

// One newsletter issue on its way to all readers.
const mailing = new mongoose.Schema(
  {
    issue: { type: mongoose.ObjectId, required: true, unique: true }, // an issue goes out only once
    status: { type: String, enum: ['sending', 'stopped', 'done'], default: 'sending' },
    total: { type: Number, default: 0 },
    sent: { type: Number, default: 0 },
    by: String,
  },
  options,
);

// Who has got which issue, so that nobody gets the same one twice.
const delivery = new mongoose.Schema({
  issue: { type: mongoose.ObjectId, required: true },
  subscriber: { type: mongoose.ObjectId, required: true },
});
delivery.index({ issue: 1, subscriber: 1 }, { unique: true });

export const Mailing = mongoose.model('Mailing', mailing);
export const Delivery = mongoose.model('Delivery', delivery);
