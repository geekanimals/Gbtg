import { User } from '../models/User.js';
import { env } from '../config/env.js';
import { ADMIN_COOKIE, MEMBER_COOKIE, isAdminSession, readSession } from '../services/session.js';
import { HttpError } from '../utils/httpError.js';

// Finds out who is asking. req.user is the logged-in member, req.staff a person who may use the
// admin panel: the admin from .env, or a member whom the admin made editor or admin.
export async function identify(req, _res, next) {
  const member = readSession(req.cookies[MEMBER_COOKIE]);
  if (member?.kind === 'member') {
    const user = await User.findById(member.id);
    if (user && !user.blocked && user.sessionVersion === member.v) req.user = user;
  }
  if (isAdminSession(readSession(req.cookies[ADMIN_COOKIE]))) {
    req.staff = { name: env.ADMIN_ID, role: 'admin', isOwner: true };
  } else if (req.user && req.user.role !== 'member') {
    req.staff = { name: req.user.name, role: req.user.role, isOwner: false };
  }
  next();
}

export function memberOnly(req, _res, next) {
  if (!req.user) throw new HttpError(401, 'Please log in first.');
  next();
}

// Without an email server nobody could confirm, so the rule applies only when mail is set up.
export function confirmedEmailOnly(req, _res, next) {
  if (env.hasMail && !req.user.emailVerified) {
    throw new HttpError(403, 'Please confirm your email first. The link is in your inbox.');
  }
  next();
}

export function staffOnly(req, _res, next) {
  if (!req.staff) throw new HttpError(401, 'Please log in to the admin panel.');
  next();
}

export function adminOnly(req, _res, next) {
  if (req.staff?.role !== 'admin') throw new HttpError(403, 'Only an admin can do this.');
  next();
}
