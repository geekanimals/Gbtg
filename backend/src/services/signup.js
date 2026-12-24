import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { env } from '../config/env.js';
import { PendingSignup } from '../models/PendingSignup.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';
import { pageLink, sendMail } from './mail.js';

// Signing up with email: 1. the form, 2. a code by email, 3. the account.

const MINUTE = 60_000;
const CODE_MINUTES = 10;
const KEEP_MINUTES = 60;
const WAIT_SECONDS = 60; // before another email can be asked for
const MOST_TRIES = 5;
const MOST_MAILS = 5; // for one address in an hour

const hashOf = (key, code) =>
  createHmac('sha256', env.JWT_SECRET).update(`${key}:${code}`).digest('hex');
const inMinutes = (minutes) => new Date(Date.now() + minutes * MINUTE);
const taken = () => {
  const message = 'This email already has an account. Please log in.';
  return new HttpError(409, message, { email: message });
};

function newCode(key) {
  const code = String(randomInt(1_000_000)).padStart(6, '0');
  return {
    code,
    values: {
      codeHash: hashOf(key, code),
      codeEndsAt: inMinutes(CODE_MINUTES),
      wrongTries: 0,
      mailedAt: new Date(),
    },
  };
}

async function mailCode(email, name, code) {
  const isSent = await sendMail({
    to: email,
    title: `${code} is your code`,
    lines: [
      `Hello ${name},`,
      `Type this code on the website to make your account: ${code}`,
      `It works for ${CODE_MINUTES} minutes. If you did not ask for it, ignore this email and do not give the code to anyone.`,
    ],
  });
  if (env.hasMail && !isSent) {
    throw new HttpError(502, 'We could not send the email. Please try again in a few minutes.');
  }
}

// What the page needs for the next step. isMailed is false on a computer without an email server;
// there the code is shown in the backend's terminal.
const nextStep = (pending) => ({
  key: pending.key,
  email: pending.email,
  waitSeconds: WAIT_SECONDS,
  isMailed: env.hasMail,
});

export async function startSignup({ email, ...values }, passwordHash) {
  if (!env.hasMail && env.isProduction) {
    throw new HttpError(503, 'Signing up by email is not open yet. Please try again later.');
  }
  if (await User.exists({ email })) throw taken();

  const [sum] = await PendingSignup.aggregate([
    { $match: { email, createdAt: { $gt: new Date(Date.now() - KEEP_MINUTES * MINUTE) } } },
    { $group: { _id: null, mails: { $sum: '$mailsSent' } } },
  ]);
  if (sum?.mails >= MOST_MAILS) {
    throw new HttpError(429, 'We have sent several codes to this email. Please wait an hour.');
  }

  const key = randomBytes(24).toString('base64url');
  const { code, values: codeValues } = newCode(key);
  const pending = await PendingSignup.create({
    key,
    email,
    values,
    passwordHash,
    ...codeValues,
    expiresAt: inMinutes(KEEP_MINUTES),
  });
  await mailCode(email, values.name, code);
  return nextStep(pending);
}

const startAgain = () => new HttpError(410, 'This took too long. Please fill in the form again.');

export async function sendNewCode(key) {
  const { code, values } = newCode(key);
  const pending = await PendingSignup.findOneAndUpdate(
    {
      key,
      mailsSent: { $lt: MOST_MAILS },
      mailedAt: { $lte: new Date(Date.now() - WAIT_SECONDS * 1000) },
    },
    { ...values, $inc: { mailsSent: 1 } },
    { returnDocument: 'after' },
  );
  if (!pending) {
    if (!(await PendingSignup.exists({ key }))) throw startAgain();
    throw new HttpError(429, 'Please wait a minute before you ask for another code.');
  }
  await mailCode(pending.email, pending.values.name, code);
  return nextStep(pending);
}

export async function finishSignup(key, code) {
  // Each try is counted before the code is compared, so tries at the same moment do not help.
  const pending = await PendingSignup.findOneAndUpdate(
    { key, expiresAt: { $gt: new Date() } },
    { $inc: { wrongTries: 1 } },
    { returnDocument: 'after' },
  );
  if (!pending) throw startAgain();
  if (pending.codeEndsAt < new Date() || pending.wrongTries > MOST_TRIES) {
    throw new HttpError(410, 'This code does not work any more. Please ask for a new one.');
  }
  if (!timingSafeEqual(Buffer.from(pending.codeHash), Buffer.from(hashOf(key, code)))) {
    throw new HttpError(400, 'This code is not right. Please check the newest email.', {
      code: 'This code is not right. Please check the newest email.',
    });
  }

  let user;
  try {
    user = await User.create({
      ...pending.values,
      email: pending.email,
      groups: pending.values.problems,
      passwordHash: pending.passwordHash,
      emailVerified: true,
      lastLoginAt: new Date(),
    });
  } catch (error) {
    if (error.code === 11000) throw taken();
    throw error;
  }
  await PendingSignup.deleteMany({ email: pending.email });
  sendMail({
    to: user.email,
    title: 'Welcome to Give Back To Gurugram',
    lines: [
      `Hello ${user.name},`,
      'Your account is ready. Next time, log in with this email and your password.',
    ],
    button: { label: 'Open my dashboard', url: pageLink('/dashboard') },
  });
  return user;
}
