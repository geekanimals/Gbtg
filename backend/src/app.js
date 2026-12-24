import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { isDatabaseReady } from './config/database.js';
import { env } from './config/env.js';
import { identify } from './middleware/auth.js';
import { handleErrors, unknownRoute } from './middleware/errors.js';
import { generalLimit, onlyOurWebsite } from './middleware/security.js';
import accountRoutes from './routes/account.js';
import adminRoutes from './routes/admin.js';
import authRoutes from './routes/auth.js';
import groupRoutes from './routes/groups.js';
import ideaRoutes from './routes/ideas.js';
import publicRoutes from './routes/public.js';

export const app = express();

app.set('trust proxy', env.TRUST_PROXY);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));

app.get('/api/health', (_req, res) => {
  const ready = isDatabaseReady();
  res.status(ready ? 200 : 503).json({ ok: ready });
});

app.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store'); // answers are personal unless a route says otherwise
  next();
});
app.use(onlyOurWebsite);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.use('/api', publicRoutes); // pages of the website; the website server reads these a lot
app.use(generalLimit);
app.use(identify);
app.use('/api/auth', authRoutes);
app.use('/api/me', accountRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/ideas', ideaRoutes);
app.use('/api/admin', adminRoutes);

app.use(unknownRoute);
app.use(handleErrors);
