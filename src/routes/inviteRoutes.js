import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { sendInvite, acceptInvite } from '../controllers/inviteController.js';

const router = Router();
router.post('/:id/send', requireAuth, sendInvite);
router.get('/accept', requireAuth, acceptInvite);

export default router;
