import { Comment } from '../models/Comment.js';
import { removePublicFile } from './storage.js';

// A post goes together with its file and the comments under it.
export async function removePost(post) {
  await post.deleteOne();
  await Promise.all([removePublicFile(post.file?.url), Comment.deleteMany({ post: post._id })]);
}
