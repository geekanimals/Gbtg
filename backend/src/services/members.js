import { Comment } from '../models/Comment.js';
import { EmailToken } from '../models/EmailToken.js';
import { Idea } from '../models/Idea.js';
import { PendingSignup } from '../models/PendingSignup.js';
import { PointEntry } from '../models/PointEntry.js';
import { Post } from '../models/Post.js';
import { Rsvp } from '../models/Rsvp.js';
import { Submission } from '../models/Submission.js';
import { Support } from '../models/Support.js';
import { User } from '../models/User.js';
import { removeIdea } from './ideas.js';
import { removePost } from './posts.js';
import { removeFile } from './storage.js';

// Removes the person and everything they posted, photos included.
export async function deleteMember(user) {
  await User.deleteOne({ _id: user._id }); // first, so nothing new can be added
  const proofs = await Submission.find({ user: user._id }).select('+photo');
  const posts = await Post.find({ user: user._id });
  const ideas = await Idea.find({ user: user._id });
  await Promise.all(proofs.map((proof) => removeFile(proof.photo)));
  await Promise.all([
    Submission.deleteMany({ user: user._id }),
    PointEntry.deleteMany({ user: user._id }),
    Comment.deleteMany({ user: user._id }),
    Support.deleteMany({ user: user._id }),
    ...posts.map(removePost),
    ...ideas.map(removeIdea),
    Rsvp.deleteMany({ user: user._id }),
    EmailToken.deleteMany({ user: user._id }),
    PendingSignup.deleteMany({ email: user.email }),
    // Without a confirmed email anyone could have typed this address.
    user.emailVerified ? Rsvp.deleteMany({ email: user.email }) : null,
  ]);
}
