import { Router } from 'express';
import * as account from '../controllers/account.js';
import * as ideas from '../controllers/ideas.js';
import * as proofs from '../controllers/proofs.js';
import { confirmedEmailOnly, memberOnly } from '../middleware/auth.js';
import { formLimit, loginLimit, uploadLimit } from '../middleware/security.js';
import { oneFile } from '../middleware/upload.js';

const router = Router();
router.use(memberOnly);

router.get('/overview', account.overview);
router.patch('/', account.update);
router.post('/password', loginLimit, account.changePassword);
router.delete('/', loginLimit, account.remove);

router.get('/proofs', proofs.mine);
router.post('/proofs', uploadLimit, confirmedEmailOnly, oneFile('photo'), proofs.send);
router.get('/proofs/:id/photo', proofs.myPhoto);

router.put('/organisation', formLimit, account.saveOrganisation);
router.delete('/organisation', account.removeOrganisation);
router.get('/events', account.events);
router.delete('/events/:id', account.giveBackSeat);

router.get('/ideas', ideas.mine);
router.post('/ideas', uploadLimit, confirmedEmailOnly, oneFile('photo'), ideas.create);
router.put('/ideas/:id', uploadLimit, confirmedEmailOnly, oneFile('photo'), ideas.update);
router.delete('/ideas/:id', ideas.remove);

export default router;
