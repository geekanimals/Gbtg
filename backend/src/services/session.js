import { createHmac, timingSafeEqual } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { ADMIN_SESSION_HOURS, MEMBER_SESSION_DAYS } from '../config/constants.js';
import { env } from '../config/env.js';

export const MEMBER_COOKIE = 'gbtg_member';
export const ADMIN_COOKIE = 'gbtg_admin';
export const GOOGLE_COOKIE = 'gbtg_google';

const cookie = (maxAge) => ({
  httpOnly: true, // page scripts cannot read it
  secure: env.isProduction,
  sameSite: 'lax',
  path: '/',
  maxAge,
});

const sign = (data, expiresIn) => jwt.sign(data, env.JWT_SECRET, { algorithm: 'HS256', expiresIn });

export function readSession(token) {
  try {
    return jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return null;
  }
}

export function startMemberSession(res, user) {
  const token = sign(
    { kind: 'member', id: user.id, v: user.sessionVersion },
    `${MEMBER_SESSION_DAYS}d`,
  );
  res.cookie(MEMBER_COOKIE, token, cookie(MEMBER_SESSION_DAYS * 86_400_000));
}

// What the browser keeps while the person is at Google (see services/google.js).
export const keepGoogleSecret = (res, secret) =>
  res.cookie(GOOGLE_COOKIE, sign({ kind: 'google', ...secret }, '10m'), cookie(10 * 60_000));

const digest = (text) => createHmac('sha256', env.JWT_SECRET).update(text).digest();

// Changes when ADMIN_ID or ADMIN_PASSWORD changes in .env, which ends old admin sessions.
const adminMark = digest(`${env.ADMIN_ID}\n${env.ADMIN_PASSWORD}`)
  .toString('base64url')
  .slice(0, 24);

// Compares in constant time, so the answer's speed gives nothing away.
export function isAdminLogin(id, password) {
  const sameId = timingSafeEqual(digest(id), digest(env.ADMIN_ID));
  const samePassword = timingSafeEqual(digest(password), digest(env.ADMIN_PASSWORD));
  return sameId && samePassword;
}

export function startAdminSession(res) {
  const token = sign({ kind: 'admin', mark: adminMark }, `${ADMIN_SESSION_HOURS}h`);
  res.cookie(ADMIN_COOKIE, token, cookie(ADMIN_SESSION_HOURS * 3_600_000));
}

export const isAdminSession = (session) => session?.kind === 'admin' && session.mark === adminMark;

export function endSession(res, name) {
  const { maxAge: _maxAge, ...rest } = cookie(0);
  res.clearCookie(name, rest);
}
