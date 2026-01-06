import { verifyJWT } from '../utils/tokens.js';
import User from '../models/User.js';

export const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.redirect('/auth/login');

    const decoded = verifyJWT(token);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.redirect('/auth/login');

    req.user = user;
    next();
  } catch {
    return res.redirect('/auth/login');
  }
};
