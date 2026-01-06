import User from '../models/User.js';
import { signJWT } from '../utils/tokens.js';

// Render login/register pages
export const getLogin = (req, res) => res.render('auth/login', { error: null });
export const getRegister = (req, res) => res.render('auth/register', { error: null });

// Register
// Register
export const postRegister = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) throw new Error('All fields are required');

    const exists = await User.findOne({ email });
    if (exists) throw new Error('Email already registered');

    console.log('Creating user:', { name, email });   // ✅ debug log
    const user = await User.create({ name, email, password });
    console.log('User saved:', user._id);             // ✅ confirm save

    const token = signJWT({ id: user._id });
    res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.redirect('/projects/dashboard');
  } catch (err) {
    next(err);
  }
};


// Login
export const postLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) throw new Error('Invalid credentials');

    const token = signJWT({ id: user._id });
    res.cookie('token', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.redirect('/projects/dashboard');
  } catch (err) {
    next(err);
  }
};

// Logout
export const logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/auth/login');
};
