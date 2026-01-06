import { Router } from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/auth.js';
import { getProfile, updateProfile, changePassword, uploadAvatar, getNotifications, markNotificationRead } from '../controllers/userController.js';

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'src/public/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

const router = Router();
router.get('/me', requireAuth, getProfile);
router.post('/me', requireAuth, updateProfile);
router.post('/me/password', requireAuth, changePassword);
router.post('/me/avatar', requireAuth, upload.single('avatar'), uploadAvatar);
router.get('/notifications', requireAuth, getNotifications);
router.post('/notifications/:id/read', requireAuth, markNotificationRead);

export default router;
