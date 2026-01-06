import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export const signJWT = (payload, options = {}) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN, ...options });

export const verifyJWT = (token) => jwt.verify(token, process.env.JWT_SECRET);

export const genToken = (len = 32) => crypto.randomBytes(len).toString('hex');
