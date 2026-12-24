import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { check } from '../middleware/validate.js';
import { User, toProfile } from '../models/User.js';
import { createToken, useToken } from '../services/emailTokens.js';
import { pageLink, sendMail } from '../services/mail.js';
import { MEMBER_COOKIE, endSession, startMemberSession } from '../services/session.js';
import { finishSignup, sendNewCode, startSignup } from '../services/signup.js';
import { HttpError } from '../utils/httpError.js';
import {
  emailCheck,
  loginCheck,
  resetCheck,
  signupCheck,
  signupCodeCheck,
  signupKeyCheck,
  tokenCheck,
} from '../validators/account.js';

const TRIES = 8;
const LOCK_MINUTES = 15;

export const hashPassword = (password) => bcrypt.hash(password, 11);
// Compared when the email is unknown, so both answers take the same time.
const noPassword = await hashPassword('nobody has this password');

async function askToVerify(user) {
  const token = await createToken(user, 'verify');
  sendMail({
    to: user.email,
    title: 'Confirm your email',
    lines: [
      `Hello ${user.name},`,
      'Please confirm your email to post proof and write in the groups.',
    ],
    button: { label: 'Confirm my email', url: pageLink(`/verify-email?token=${token}`) },
  });
}

// `needsEmailCheck` tells the page whether to ask for the confirmation at all.
const answer = (user) => ({
  user: { ...toProfile(user), needsEmailCheck: env.hasMail && !user.emailVerified },
});

export function me(req, res) {
  res.json(req.user ? answer(req.user) : { user: null });
}

// ---------- Signing up: the account is made only after the code from the email ----------

export async function signup(req, res) {
  const { password, ...values } = check(signupCheck, req.body);
  res.status(202).json(await startSignup(values, await hashPassword(password)));
}

export async function newCode(req, res) {
  res.json(await sendNewCode(check(signupKeyCheck, req.body).key));
}

export async function confirmSignup(req, res) {
  const { key, code } = check(signupCodeCheck, req.body);
  const user = await finishSignup(key, code);
  startMemberSession(res, user);
  res.status(201).json(answer(user));
}

// ---------- Logging in ----------

export async function login(req, res) {
  const { email, password } = check(loginCheck, req.body);
  const user = await User.findOne({ email }).select('+passwordHash +failedLogins +lockedUntil');

  if (user?.lockedUntil > new Date()) {
    throw new HttpError(
      429,
      `Too many wrong tries. Please wait ${LOCK_MINUTES} minutes or set a new password.`,
    );
  }
  const isRight = await bcrypt.compare(password, user?.passwordHash || noPassword);
  if (!user || !isRight) {
    if (user) {
      const { failedLogins } = await User.findByIdAndUpdate(
        user._id,
        { $inc: { failedLogins: 1 } },
        { returnDocument: 'after' },
      ).select('+failedLogins');
      if (failedLogins >= TRIES) {
        await User.updateOne(
          { _id: user._id },
          { failedLogins: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60_000) },
        );
      }
    }
    throw new HttpError(401, 'The email or password is not right.');
  }
  if (user.blocked) throw new HttpError(403, 'This account is closed. Please write to us.');

  user.set({ failedLogins: 0, lockedUntil: undefined, lastLoginAt: new Date() });
  await user.save();
  startMemberSession(res, user);
  res.json(answer(user));
}

export function logout(_req, res) {
  endSession(res, MEMBER_COOKIE);
  res.json({ ok: true });
}

export async function verify(req, res) {
  const { token } = check(tokenCheck, req.body);
  await User.updateOne({ _id: await useToken(token, 'verify') }, { emailVerified: true });
  res.json({ ok: true });
}

export async function resend(req, res) {
  if (!req.user.emailVerified) await askToVerify(req.user);
  res.json({ ok: true });
}

// The answer is the same whether or not the email has an account.
export async function forgot(req, res) {
  const { email } = check(emailCheck, req.body);
  res.json({ ok: true });

  const user = await User.findOne({ email, blocked: false });
  if (!user) return;
  const token = await createToken(user, 'reset');
  await sendMail({
    to: user.email,
    title: 'Set a new password',
    lines: [
      `Hello ${user.name},`,
      'Use this button within one hour to set a new password. If you did not ask for this, you can ignore this email.',
    ],
    button: { label: 'Set a new password', url: pageLink(`/reset-password?token=${token}`) },
  });
}

export async function reset(req, res) {
  const { token, password } = check(resetCheck, req.body);
  const id = await useToken(token, 'reset');
  const user = await User.findByIdAndUpdate(
    id,
    {
      passwordHash: await hashPassword(password),
      hasPassword: true,
      emailVerified: true, // the link came through this email
      failedLogins: 0,
      $unset: { lockedUntil: 1 },
      $inc: { sessionVersion: 1 },
    },
    { returnDocument: 'after' },
  );
  if (!user || user.blocked)
    throw new HttpError(403, 'This account is closed. Please write to us.');
  startMemberSession(res, user);
  res.json(answer(user));
}
