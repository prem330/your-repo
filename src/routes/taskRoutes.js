import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createTask, updateTaskStatus } from '../controllers/taskController.js';

const router = Router();
router.post('/:id', requireAuth, createTask);
router.post('/:taskId/status', requireAuth, updateTaskStatus);

export default router;
