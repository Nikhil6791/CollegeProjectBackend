import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const sign = (payload, secret, expiresIn) => jwt.sign(payload, secret, { expiresIn });
const verify = (token, secret) => jwt.verify(token, secret);

export const generateAccessToken = (user) => {
  return sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_TOKEN_SECRET, process.env.JWT_ACCESS_EXPIRES || '15m');
};

export const generateRefreshToken = (user) => {
  return sign({ id: user.id, role: user.role }, process.env.JWT_REFRESH_TOKEN_SECRET, process.env.JWT_REFRESH_EXPIRES || '7d');
};

export const verifyAccessToken = (token) => verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
export const verifyRefreshToken = (token) => verify(token, process.env.JWT_REFRESH_TOKEN_SECRET);
