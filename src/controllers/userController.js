import User from '../models/User.js';

export const getProfile = (req, res) => {
  res.render('profile', { user: req.user, error: null, success: null });
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (name) req.user.name = name;
    await req.user.save();
    res.render('profile', { user: req.user, success: 'Profile updated', error: null });
  } catch (e) { next(e); }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!(await req.user.comparePassword(currentPassword))) throw new Error('Current password incorrect');
    req.user.password = newPassword;
    await req.user.save();
    res.render('profile', { user: req.user, success: 'Password changed', error: null });
  } catch (e) { next(e); }
};

export const uploadAvatar = async (req, res, next) => {
  try {
    // In production, use storage (S3/Cloudinary). Here: mock file URL from multer
    if (!req.file) throw new Error('No file uploaded');
    req.user.avatarUrl = `/uploads/${req.file.filename}`;
    await req.user.save();
    res.render('profile', { user: req.user, success: 'Photo updated', error: null });
  } catch (e) { next(e); }
};

export const getNotifications = async (req, res) => {
  res.json(req.user.notifications || []);
};

export const markNotificationRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const note = req.user.notifications.id(id);
    if (note) note.read = true;
    await req.user.save();
    res.json({ ok: true });
  } catch (e) { next(e); }
};
