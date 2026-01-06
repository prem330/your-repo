import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getDashboard, createProject, getProject, addMember } from '../controllers/projectController.js';

const router = Router();
router.get('/dashboard', requireAuth, getDashboard);
router.post('/', requireAuth, createProject);
router.get('/:id', requireAuth, getProject);
router.post('/:id/members', requireAuth, addMember);

export default router;
