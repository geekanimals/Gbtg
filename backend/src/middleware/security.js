import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

const isHomeNetwork = (origin) => {
  try {
    const { hostname } = new URL(origin);
    return /^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(hostname);
  } catch {
    return false;
  }
};

// Browsers say which site a request comes from. Changes are accepted only from our own website,
// so another site cannot act for someone who is logged in here.
export function onlyOurWebsite(req, _res, next) {
  const { origin } = req.headers;
  const isReading = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  const isAllowed =
    !origin || env.FRONTEND_URL.includes(origin) || (!env.isProduction && isHomeNetwork(origin));
  if (isReading || isAllowed) return next();
  throw new HttpError(403, 'This request did not come from our website.');
}

const limit = (minutes, count, message) =>
  rateLimit({
    windowMs: minutes * 60_000,
    limit: env.isTest ? 10_000 : count,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: () => {
      throw new HttpError(429, message);
    },
  });

// Counted per internet address. In India many phones share one, so the limits are generous;
// logins are also protected per account (controllers/auth.js) and for the admin as a whole.
export const generalLimit = limit(1, 600, 'Too many requests. Please wait a minute.');
export const formLimit = limit(
  10,
  60,
  'You have sent several forms. Please try again in 10 minutes.',
);
export const loginLimit = limit(15, 60, 'Too many tries. Please wait 15 minutes.');
export const uploadLimit = limit(60, 60, 'Too many uploads. Please try again in an hour.');
