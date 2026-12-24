import { Router } from 'express';
import * as groups from '../controllers/groups.js';
import { confirmedEmailOnly, memberOnly } from '../middleware/auth.js';
import { formLimit } from '../middleware/security.js';
import { oneFile } from '../middleware/upload.js';

const router = Router();
const writers = [memberOnly, confirmedEmailOnly, formLimit];

router.get('/', groups.list);
router.get('/:group/posts', groups.posts);
router.get('/:group/members', memberOnly, groups.members);
router.put('/:group/membership', memberOnly, groups.join);
router.delete('/:group/membership', memberOnly, groups.leave);
router.post('/:group/posts', ...writers, oneFile('file'), groups.write);
router.delete('/posts/:id', memberOnly, groups.removeMine);

router.get('/posts/:id/comments', groups.comments);
router.post('/posts/:id/comments', ...writers, groups.comment);
router.delete('/comments/:id', memberOnly, groups.removeMyComment);

export default router;
