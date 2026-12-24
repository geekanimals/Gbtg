import { Router } from 'express';
import * as auth from '../controllers/auth.js';
import * as google from '../controllers/google.js';
import { memberOnly } from '../middleware/auth.js';
import { formLimit, loginLimit } from '../middleware/security.js';

const router = Router();

router.get('/me', auth.me);
router.post('/signup', formLimit, auth.signup);
router.post('/signup/code', formLimit, auth.newCode);
router.post('/signup/confirm', loginLimit, auth.confirmSignup);
router.post('/login', loginLimit, auth.login);
router.post('/logout', auth.logout);
router.get('/google', loginLimit, google.start);
router.get('/google/callback', loginLimit, google.finish);
router.post('/verify', loginLimit, auth.verify);
router.post('/verify/resend', memberOnly, formLimit, auth.resend);
router.post('/forgot', formLimit, auth.forgot);
router.post('/reset', loginLimit, auth.reset);

export default router;
