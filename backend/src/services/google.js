import { createHash, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env, siteUrl } from '../config/env.js';

// "Continue with Google". The person logs in at Google; we only get their name and email.
// 1. startGoogle: the address at Google, and a secret kept in the browser's cookie.
// 2. finishGoogle: Google sends the person back with a code, which this server exchanges for
//    their details. The secret proves that the same browser started the login.

const redirectUri = `${siteUrl}/api/auth/google/callback`;
const random = () => randomBytes(32).toString('base64url');

export function startGoogle(next) {
  const secret = { state: random(), nonce: random(), verifier: random(), next };
  const address = new URL(env.GOOGLE_AUTH_URL);
  address.search = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state: secret.state,
    nonce: secret.nonce,
    code_challenge: createHash('sha256').update(secret.verifier).digest('base64url'),
    code_challenge_method: 'S256',
    prompt: 'select_account',
  });
  return { address: address.href, secret };
}

// Returns { googleId, email, name }, or null when anything about the answer is not right.
export async function finishGoogle({ code, state }, secret) {
  if (!code || !secret || state !== secret.state) return null;
  const response = await fetch(env.GOOGLE_TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({
      code,
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
      code_verifier: secret.verifier,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    console.error('Google refused the login:', response.status, await response.text());
    return null;
  }
  // The token comes straight from Google over HTTPS, so its signature need not be checked again.
  const person = jwt.decode((await response.json()).id_token);
  const isRight =
    ['https://accounts.google.com', 'accounts.google.com'].includes(person?.iss) &&
    person.aud === env.GOOGLE_CLIENT_ID &&
    person.exp * 1000 > Date.now() &&
    person.nonce === secret.nonce &&
    person.email_verified === true;
  if (!isRight) return null;
  const email = person.email.toLowerCase();
  return { googleId: person.sub, email, name: (person.name || email.split('@')[0]).slice(0, 80) };
}
