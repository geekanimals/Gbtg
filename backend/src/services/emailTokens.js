import { createHash, randomBytes } from 'node:crypto';
import { EmailToken } from '../models/EmailToken.js';
import { HttpError } from '../utils/httpError.js';

const hashOf = (token) => createHash('sha256').update(token).digest('hex');
const hours = { verify: 72, reset: 1 };

export async function createToken(user, purpose) {
  const token = randomBytes(32).toString('base64url');
  await EmailToken.deleteMany({ user: user._id, purpose });
  await EmailToken.create({
    user: user._id,
    purpose,
    hash: hashOf(token),
    expiresAt: new Date(Date.now() + hours[purpose] * 3_600_000),
  });
  return token;
}

// Works once: the token is deleted in the same step that finds it.
export async function useToken(token, purpose) {
  const found = await EmailToken.findOneAndDelete({ hash: hashOf(token), purpose });
  if (!found || found.expiresAt < new Date()) {
    throw new HttpError(400, 'This link is old or already used. Please ask for a new one.');
  }
  return found.user;
}
