import mongoose from 'mongoose';

// One-time links for "confirm your email" and "new password". Only a hash is stored.
const schema = new mongoose.Schema({
  user: { type: mongoose.ObjectId, ref: 'User', required: true, index: true },
  purpose: { type: String, enum: ['verify', 'reset'], required: true },
  hash: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true, expires: 0 }, // MongoDB removes it after this time
});

export const EmailToken = mongoose.model('EmailToken', schema);
