import { Router } from 'express';
import * as content from '../controllers/content.js';
import * as forms from '../controllers/forms.js';
import * as ideas from '../controllers/ideas.js';
import * as community from '../controllers/community.js';
import { identify } from '../middleware/auth.js';
import { formLimit } from '../middleware/security.js';

const router = Router();

router.get('/content/:resource', content.list);
router.get('/content/:resource/:slug', content.one);
router.get('/files/:name', content.file);
router.get('/images/:folder/:name', content.picture);
router.get('/settings', community.settings);
router.get('/leaderboard', community.leaders);
router.get('/stats', community.stats);

router.get('/ideas', ideas.list);

router.post('/requests', formLimit, forms.sendForm);
router.post('/newsletter', formLimit, forms.subscribe);
router.post('/newsletter/confirm', formLimit, forms.confirm);
router.post('/newsletter/unsubscribe', formLimit, forms.unsubscribe);
router.get('/events/:slug/seats', forms.seats);
router.post('/events/:slug/rsvp', formLimit, identify, forms.rsvp);

export default router;
