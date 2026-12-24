import { Router } from 'express';
import * as ideas from '../controllers/ideas.js';
import { memberOnly } from '../middleware/auth.js';

// The list itself is in routes/public.js. Members write theirs under /api/me/ideas.
const router = Router();

router.get('/:id/support', ideas.readSupport);
router.put('/:id/support', memberOnly, ideas.support);
router.delete('/:id/support', memberOnly, ideas.endSupport);

export default router;
