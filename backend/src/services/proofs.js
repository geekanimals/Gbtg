import { PointEntry } from '../models/PointEntry.js';
import { Submission } from '../models/Submission.js';
import { User } from '../models/User.js';
import { countPoints } from './points.js';

// Approve or send back a proof. Only the first of two people pressing at once succeeds, and one
// proof can never give points twice (PointEntry.submission is unique). An approved proof can
// still be sent back later, which takes its points away.
export async function decide(id, { approve, reason, by }) {
  const proof = await Submission.findOneAndUpdate(
    { _id: id, status: approve ? 'pending' : { $in: ['pending', 'approved'] } },
    {
      status: approve ? 'approved' : 'returned',
      reason: approve ? '' : reason,
      checkedBy: by,
      checkedAt: new Date(),
    },
    { returnDocument: 'after' },
  );
  if (!proof) return null;

  if (approve) {
    await PointEntry.updateOne(
      { submission: proof._id },
      { $setOnInsert: { user: proof.user, points: proof.points, reason: proof.taskTitle } },
      { upsert: true },
    );
  } else {
    await PointEntry.deleteOne({ submission: proof._id });
  }
  await countPoints(proof.user);
  return { proof, member: await User.findById(proof.user) };
}
