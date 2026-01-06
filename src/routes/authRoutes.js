import { Router } from 'express';
import { getLogin, getRegister, postLogin, postRegister, logout } from '../controllers/authController.js';

const router = Router();

router.get('/login', getLogin);
router.get('/register', getRegister);

// ✅ Pass controller functions directly
router.post('/login', postLogin);
router.post('/register', postRegister);

router.post('/logout', logout);

export default router;
