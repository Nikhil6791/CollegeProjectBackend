import prisma from '../config/database.js';
import bcrypt from 'bcrypt';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import { BadRequest } from '../utils/errors.js';

export const register = async (payload) => {
  const { email, password, name } = payload;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new BadRequest('Email already in use');
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, password: hashed, name } });
  return { id: user.id, email: user.email, name: user.name, role: user.role };
};

export const login = async (payload) => {
  const { email, password } = payload;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new BadRequest('Invalid credentials');
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new BadRequest('Invalid credentials');
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  // persist refresh token
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt } });
  return { accessToken, refreshToken, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
};

export const refresh = async (token) => {
  if (!token) throw new BadRequest('No refresh token');
  // verify token exists in db
  const record = await prisma.refreshToken.findUnique({ where: { token } });
  if (!record) throw new BadRequest('Invalid refresh token');
  const payload = verifyRefreshToken(token);
  const user = await prisma.user.findUnique({ where: { id: payload.id } });
  if (!user) throw new BadRequest('User not found');
  // rotate
  await prisma.refreshToken.deleteMany({ where: { userId: user.id } });
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt } });
  return { accessToken, refreshToken };
};

export const logout = async (token) => {
  if (!token) return;
  await prisma.refreshToken.deleteMany({ where: { token } });
};
