import mongoose from 'mongoose';

// Someone who filled in the sign-up form but has not typed the code from the email yet. The
// account is made only after that. MongoDB removes the entry when its time is over.
const schema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true }, // known only to the browser that signed up
    email: { type: String, required: true, index: true },
    values: { type: mongoose.Schema.Types.Mixed, required: true },
    passwordHash: { type: String, required: true },
    codeHash: { type: String, required: true },
    wrongTries: { type: Number, default: 0 },
    mailsSent: { type: Number, default: 1 },
    mailedAt: { type: Date, required: true },
    codeEndsAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true, minimize: false },
);

export const PendingSignup = mongoose.model('PendingSignup', schema);
