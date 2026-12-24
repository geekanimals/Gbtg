import { Router } from 'express';
import * as admin from '../controllers/admin.js';
import * as community from '../controllers/adminCommunity.js';
import * as content from '../controllers/adminContent.js';
import * as newsletter from '../controllers/adminNewsletter.js';
import * as people from '../controllers/adminPeople.js';
import { adminOnly, staffOnly } from '../middleware/auth.js';
import { loginLimit } from '../middleware/security.js';
import { oneFile } from '../middleware/upload.js';

const router = Router();

router.post('/login', loginLimit, admin.login);
router.post('/logout', admin.logout);
router.get('/me', admin.me);

// From here on: editors and admins.
router.use(staffOnly);
router.get('/overview', admin.overview);

router.get('/proofs', admin.proofs);
router.get('/proofs/:id/photo', admin.proofPhoto);
router.post('/proofs/:id/check', admin.checkProof);
router.get('/posts', community.posts);
router.post('/posts/:id/check', community.checkPost);
router.get('/comments', community.comments);
router.post('/comments/:id/check', community.checkComment);
router.get('/ideas', community.ideas);
router.post('/ideas/:id/check', community.checkIdea);

router.get('/content', content.describe);
router.post('/uploads', oneFile('file'), content.upload);
router.get('/content/:resource', content.list);
router.post('/content/:resource', content.create);
router.get('/content/:resource/:id', content.read);
router.put('/content/:resource/:id', content.update);
router.delete('/content/:resource/:id', content.remove);

// From here on: admins only, because these hold people's contact details.
router.use(adminOnly);
router.get('/requests', people.requests);
router.get('/requests.csv', people.requestsCsv);
router.patch('/requests/:id', people.updateRequest);
router.delete('/requests/:id', people.removeRequest);
router.get('/members', people.members);
router.post('/members/:id/organisation', community.checkOrganisation);
router.patch('/members/:id', people.updateMember);
router.delete('/members/:id', people.removeMember);
router.get('/rsvps', people.rsvpCounts);
router.get('/rsvps/:slug', people.rsvps);
router.get('/rsvps/:slug/list.csv', people.rsvpsCsv);
router.delete('/rsvps/:slug/:id', people.removeRsvp);
router.get('/subscribers', people.subscribers);
router.get('/subscribers.csv', people.subscribersCsv);
router.delete('/subscribers/:id', people.removeSubscriber);
router.get('/newsletters', newsletter.list);
router.post('/newsletters/:id/test', newsletter.test);
router.post('/newsletters/:id/send', newsletter.send);
router.get('/settings', admin.readSettings);
router.put('/settings', admin.saveSettings);
router.get('/history', admin.history);

export default router;
