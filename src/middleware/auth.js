import dotenv from 'dotenv';
import { verifyAccessToken } from '../utils/jwt.js';
import { error } from '../utils/response.js';
import prisma from '../config/database.js';
dotenv.config();

export const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken || req.headers.authorization?.split(' ')[1];
    if (!token) return error(res, 'Authentication required', [], 401);
    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({ where: { id: payload.id } });
    if (!user) return error(res, 'User not found', [], 401);
    req.user = user;
    next();
  } catch (err) {
    return error(res, 'Invalid or expired token', [], 401);
  }
};
