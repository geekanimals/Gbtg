import { PointEntry } from '../models/PointEntry.js';
import { User, publicName } from '../models/User.js';

// The total is always counted again from the list, so it can never drift.
export async function countPoints(userId) {
  const [sum] = await PointEntry.aggregate([
    { $match: { user: userId } },
    { $group: { _id: null, points: { $sum: '$points' } } },
  ]);
  const points = sum?.points || 0;
  await User.updateOne({ _id: userId }, { points });
  return points;
}

const INDIA = 330 * 60_000; // minutes ahead of UTC

// Weeks start on Monday and months on the 1st, both at midnight in India.
export function periodStart(period, now = new Date()) {
  if (period === 'all') return null;
  const local = new Date(now.getTime() + INDIA);
  local.setUTCHours(0, 0, 0, 0);
  if (period === 'week') local.setUTCDate(local.getUTCDate() - ((local.getUTCDay() + 6) % 7));
  else local.setUTCDate(1);
  return new Date(local.getTime() - INDIA);
}

export async function leaderboard(period, limit = 50) {
  const start = periodStart(period);
  const rows = await PointEntry.aggregate([
    ...(start ? [{ $match: { createdAt: { $gte: start } } }] : []),
    {
      $group: {
        _id: '$user',
        points: { $sum: '$points' },
        tasks: { $sum: 1 },
        last: { $max: '$_id' },
      },
    },
    { $lookup: { from: User.collection.name, localField: '_id', foreignField: '_id', as: 'user' } },
    { $unwind: '$user' },
    { $match: { 'user.showOnLeaderboard': true, 'user.blocked': false } },
    { $sort: { points: -1, last: 1 } }, // equal points: whoever got there first
    { $limit: limit },
  ]);
  return rows.map((row, index) => ({
    rank: index + 1,
    id: String(row._id),
    name: publicName(row.user.name),
    area: row.user.area,
    points: row.points,
    total: row.user.points,
    tasks: row.tasks,
  }));
}

export async function rankOf(user) {
  if (user.points === 0) return null;
  return (await User.countDocuments({ points: { $gt: user.points }, blocked: false })) + 1;
}
