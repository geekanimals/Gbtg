// Starts the backend with a test database and small helpers to talk to it like a browser would.
// The database: TEST_MONGODB_URI, or a local MongoDB. It is emptied, so never use a real one.
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after } from 'node:test';
import jwt from 'jsonwebtoken';
import { SMTPServer } from 'smtp-server';

export const ADMIN = { id: 'test-admin', password: 'test-password-123' };
export const mails = [];
const uploads = mkdtempSync(path.join(os.tmpdir(), 'gbtg-test-'));

const mailServer = new SMTPServer({
  authOptional: true,
  disabledCommands: ['STARTTLS'],
  onData(stream, session, done) {
    let raw = '';
    stream.on('data', (chunk) => (raw += chunk));
    stream.on('end', () => {
      const text = raw.replace(/=\r\n/g, '').replace(/=3D/g, '=');
      mails.push({ to: session.envelope.rcptTo.map((r) => r.address), text });
      done();
    });
  },
});
await new Promise((resolve) => mailServer.listen(0, '127.0.0.1', resolve));

// Stands in for Google: gives the details in `googlePerson` for any code.
export const googlePerson = {};
const googleServer = createServer((request, response) => {
  const token = jwt.sign(googlePerson, 'not checked');
  response.setHeader('content-type', 'application/json');
  response.end(JSON.stringify({ id_token: token }));
});
await new Promise((resolve) => googleServer.listen(0, '127.0.0.1', resolve));

const databaseName = `gbtg_test_${process.pid}`;
Object.assign(process.env, {
  NODE_ENV: 'test',
  FRONTEND_URL: 'http://site.test',
  MONGODB_URI: `${process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017'}/${databaseName}`,
  ADMIN_ID: ADMIN.id,
  ADMIN_PASSWORD: ADMIN.password,
  ADMIN_PATH: 'door-9x',
  JWT_SECRET: 'only-for-tests-only-for-tests-only-for-tests',
  GOOGLE_CLIENT_ID: 'our-client-id',
  GOOGLE_CLIENT_SECRET: 'our-secret',
  GOOGLE_TOKEN_URL: `http://127.0.0.1:${googleServer.address().port}/token`,
  SMTP_HOST: '127.0.0.1',
  SMTP_PORT: String(mailServer.server.address().port),
  SMTP_USER: '',
  MAIL_FROM: 'GBTG <site@example.com>',
  MAIL_TO: 'team@example.com',
  CF_ACCOUNT_ID: '',
  R2_ACCESS_KEY_ID: '',
  R2_SECRET_ACCESS_KEY: '',
  R2_BUCKET_NAME: '',
  R2_PUBLIC_URL: '',
  UPLOAD_DIR: uploads,
});

const { app } = await import('../src/app.js');
const database = await import('../src/config/database.js');
const { default: mongoose } = await import('mongoose');

await database.connectDatabase();
const server = await new Promise((resolve) => {
  const started = app.listen(0, '127.0.0.1', () => resolve(started));
});
const address = `http://127.0.0.1:${server.address().port}/api`;

after(async () => {
  await mongoose.connection.dropDatabase();
  await database.disconnectDatabase();
  server.closeAllConnections();
  server.close();
  mailServer.close();
  googleServer.close();
  rmSync(uploads, { recursive: true, force: true });
});

// One visitor with their own cookies: const asha = browser(); await asha.post('/auth/login', {...})
export function browser(origin = 'http://site.test') {
  const cookies = new Map();
  const send = (method) => async (url, body, extraHeaders) => {
    const isForm = body instanceof FormData;
    const response = await fetch(address + url, {
      method,
      redirect: 'manual',
      headers: {
        origin,
        cookie: [...cookies].map(([name, value]) => `${name}=${value}`).join('; '),
        ...(body !== undefined && !isForm && { 'content-type': 'application/json' }),
        ...extraHeaders,
      },
      body: isForm || body === undefined ? body : JSON.stringify(body),
    });
    for (const line of response.headers.getSetCookie()) {
      const [, name, value] = line.match(/^([^=]+)=([^;]*)/);
      if (value) cookies.set(name, value);
      else cookies.delete(name);
    }
    const isJson = response.headers.get('content-type')?.includes('json');
    return {
      status: response.status,
      headers: response.headers,
      body: isJson ? await response.json() : Buffer.from(await response.arrayBuffer()),
    };
  };
  return {
    cookies,
    get: send('GET'),
    post: send('POST'),
    put: send('PUT'),
    patch: send('PATCH'),
    delete: send('DELETE'),
  };
}

export async function waitForMail(test) {
  for (let tries = 0; tries < 100; tries += 1) {
    const found = mails.findLast(test);
    if (found) return found;
    await new Promise((resolve) => setTimeout(resolve, 30));
  }
  throw new Error('The email did not arrive');
}

const tokenIn = (mail) => mail.text.match(/token=([\w-]+)/)[1];
export const tokenFor = async (email, subject) =>
  tokenIn(await waitForMail((mail) => mail.to.includes(email) && mail.text.includes(subject)));

// The newest sign-up code sent to this address.
export async function codeFor(email) {
  const isCode = (mail) => mail.to.includes(email) && /Subject: \d{6} is your code/.test(mail.text);
  return (await waitForMail(isCode)).text.match(/Subject: (\d{6})/)[1];
}

let people = 0;
// verified: false is a member from the time before codes, who never confirmed the email.
export async function newMember({ verified = true, ...values } = {}) {
  people += 1;
  const email = `member${people}@example.com`;
  const member = browser();
  const { body } = await member.post('/auth/signup', {
    name: `Member Number${people}`,
    email,
    password: 'good-password',
    problems: ['water'],
    ...values,
  });
  const code = await codeFor(email);
  const answer = await member.post('/auth/signup/confirm', { key: body.key, code });
  const { id } = answer.body.user;
  if (!verified) await mongoose.model('User').updateOne({ _id: id }, { emailVerified: false });
  return Object.assign(member, { id, email });
}

export async function newAdmin() {
  const admin = browser();
  await admin.post('/admin/login', ADMIN);
  return admin;
}
