import mongoose from 'mongoose';
import { options } from './toJson.js';

export const REQUEST_STATUSES = ['new', 'in-progress', 'done', 'closed'];

// One filled form from the website. The questions are in validators/forms.js.
const schema = new mongoose.Schema(
  {
    type: { type: String, required: true, index: true },
    title: { type: String, required: true },
    name: String,
    email: String,
    phone: String,
    answers: [{ _id: false, label: String, value: String }],
    status: { type: String, enum: REQUEST_STATUSES, default: 'new', index: true },
    notes: [{ _id: false, text: String, by: String, at: Date }],
  },
  options,
);

export const FormRequest = mongoose.model('FormRequest', schema);
