import { z } from 'zod';
import { env } from '../config/env.js';
import { check } from '../middleware/validate.js';
import { PointEntry } from '../models/PointEntry.js';
import { Rsvp } from '../models/Rsvp.js';
import { getSettings } from '../models/Setting.js';
import { User } from '../models/User.js';
import { leaderboard } from '../services/points.js';

export async function settings(_req, res) {
  const { cityScore, cityScoreNote, badges, firstLevel } = await getSettings();
  res.json({ cityScore, cityScoreNote, badges, firstLevel, googleLogin: env.hasGoogle });
}

export async function leaders(req, res) {
  const { period } = check(
    z.object({ period: z.enum(['week', 'month', 'all']).default('all') }),
    req.query,
  );
  res.json({ period, items: await leaderboard(period) });
}

// Real counts for the city dashboard.
export async function stats(_req, res) {
  const [members, tasksDone, eventSeats] = await Promise.all([
    User.countDocuments({ blocked: false }),
    PointEntry.countDocuments(),
    Rsvp.countDocuments(),
  ]);
  res.json({ members, tasksDone, eventSeats });
}
