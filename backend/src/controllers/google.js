import { env, siteUrl } from '../config/env.js';
import { User } from '../models/User.js';
import { finishGoogle, startGoogle } from '../services/google.js';
import {
  GOOGLE_COOKIE,
  endSession,
  keepGoogleSecret,
  readSession,
  startMemberSession,
} from '../services/session.js';
import { notFound } from '../utils/httpError.js';

// Only pages of this website, so that nobody can be sent elsewhere after logging in.
const ownPage = (path) => (/^\/[a-z0-9][^\\\s]*$/i.test(path) ? path : '/dashboard');

export function start(req, res) {
  if (!env.hasGoogle) throw notFound();
  const { address, secret } = startGoogle(ownPage(String(req.query.next || '')));
  keepGoogleSecret(res, secret);
  res.redirect(address);
}

async function memberFor({ googleId, email, name }) {
  const known = await User.findOne({ googleId });
  if (known) return { user: known };

  const user = await User.findOne({ email }).select('+googleId +passwordHash');
  if (!user) {
    const values = { googleId, email, name, emailVerified: true, hasPassword: false };
    return { user: await User.create(values), isNew: true };
  }
  if (user.googleId) return {}; // this address now belongs to another Google account
  user.googleId = googleId;
  if (!user.emailVerified) {
    // Someone else may have signed up with this address. Google says whose it is, so the old
    // password and logins end here.
    user.set({ emailVerified: true, passwordHash: undefined, hasPassword: false });
    user.sessionVersion += 1;
  }
  return { user };
}

// A page in the browser, not an API call: every way out is an address on the website.
export async function finish(req, res) {
  const goTo = (path) => res.redirect(`${siteUrl}${path}`);
  if (!env.hasGoogle) throw notFound();
  const secret = readSession(req.cookies[GOOGLE_COOKIE]);
  endSession(res, GOOGLE_COOKIE);
  if (req.query.error) return goTo('/login'); // they pressed Cancel at Google

  const person = await finishGoogle(
    { code: String(req.query.code || ''), state: String(req.query.state || '') },
    secret?.kind === 'google' ? secret : null,
  ).catch((error) => {
    console.error('Google login:', error.message);
    return null;
  });
  if (!person) return goTo('/login?problem=google');

  const { user, isNew } = await memberFor(person);
  if (!user) return goTo('/login?problem=google');
  if (user.blocked) return goTo('/login?problem=closed');
  user.lastLoginAt = new Date();
  await user.save();
  startMemberSession(res, user);
  return goTo(isNew ? '/profile?welcome=yes' : secret.next);
}
