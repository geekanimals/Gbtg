import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Reads backend/.env. Values already set on the server win over the file.
try {
  process.loadEnvFile(path.join(root, '.env'));
} catch {
  // No .env file: the values must come from the server itself.
}

const list = z
  .string()
  .default('')
  .transform((text) =>
    text
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  );
const optional = z.string().trim().default('');

const schema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(5001),
    FRONTEND_URL: list.pipe(z.array(z.url()).min(1, 'add the address of the website')),
    TRUST_PROXY: z.coerce.number().int().min(0).max(5).default(1),
    MONGODB_URI: z
      .string({ error: 'is missing' })
      .regex(/^mongodb(\+srv)?:\/\/\S+$/, 'must start with mongodb:// or mongodb+srv://'),
    ADMIN_ID: z.string({ error: 'is missing' }).trim().min(3, 'needs at least 3 characters'),
    ADMIN_PASSWORD: z.string({ error: 'is missing' }).min(10, 'needs at least 10 characters'),
    ADMIN_PATH: z
      .string()
      .regex(/^[a-z0-9-]+$/, 'may have small letters, numbers and dashes only')
      .default(''),
    JWT_SECRET: z.string({ error: 'is missing' }).min(32, 'needs at least 32 characters'),
    SMTP_HOST: optional,
    SMTP_PORT: z.coerce.number().int().positive().default(587),
    SMTP_USER: optional,
    SMTP_PASS: z.string().default(''),
    MAIL_FROM: optional,
    MAIL_TO: list,
    MAIL_PAUSE_MS: z.coerce.number().int().min(0).max(60_000).default(1000),
    GOOGLE_CLIENT_ID: optional,
    GOOGLE_CLIENT_SECRET: optional,
    GOOGLE_AUTH_URL: z.url().default('https://accounts.google.com/o/oauth2/v2/auth'),
    GOOGLE_TOKEN_URL: z.url().default('https://oauth2.googleapis.com/token'),
    R2_ACCOUNT_ID: optional,
    R2_ACCESS_KEY_ID: optional,
    R2_SECRET_ACCESS_KEY: optional,
    R2_BUCKET: optional,
    R2_FOLDER: z.string().trim().default('gbtg'),
    R2_ENDPOINT: optional,
    UPLOAD_DIR: z.string().default(path.join(root, 'uploads')),
  })
  .superRefine((env, context) => {
    const problem = (name, message) => context.addIssue({ code: 'custom', path: [name], message });
    if (env.SMTP_HOST && !env.MAIL_FROM) problem('MAIL_FROM', 'is needed when SMTP_HOST is set');
    if (env.GOOGLE_CLIENT_ID && !env.GOOGLE_CLIENT_SECRET) {
      problem('GOOGLE_CLIENT_SECRET', 'is needed when GOOGLE_CLIENT_ID is set');
    }
    const r2 = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET'];
    const filled = r2.filter((name) => env[name]);
    if (filled.length > 0 && filled.length < r2.length) {
      r2.filter((name) => !env[name]).forEach((name) => problem(name, 'is needed for R2'));
    }
  });

// An empty line in .env ("SMTP_PORT=") means "not set".
const given = Object.fromEntries(Object.entries(process.env).filter(([, value]) => value !== ''));
const result = schema.safeParse(given);

if (!result.success) {
  console.error('\nThe backend cannot start. Please fix these lines in backend/.env:\n');
  result.error.issues.forEach((issue) => console.error(`  ${issue.path[0]} ${issue.message}`));
  console.error('\nbackend/.env.example explains each one.\n');
  process.exit(1);
}

export const env = {
  ...result.data,
  FRONTEND_URL: result.data.FRONTEND_URL.map((url) => new URL(url).origin),
  isProduction: result.data.NODE_ENV === 'production',
  isTest: result.data.NODE_ENV === 'test',
  hasMail: Boolean(result.data.SMTP_HOST),
  hasGoogle: Boolean(result.data.GOOGLE_CLIENT_ID),
  hasR2: Boolean(result.data.R2_BUCKET),
};

// Links in emails go to the first address in FRONTEND_URL.
export const siteUrl = env.FRONTEND_URL[0];
