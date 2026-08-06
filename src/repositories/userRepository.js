import prisma from "../config/database.js";

export const createUser = (data) => prisma.user.create({ data });
export const findByEmail = (email) =>
  prisma.user.findUnique({ where: { email } });
export const findById = (id) => prisma.user.findUnique({ where: { id } });
export const deleteRefreshTokensByUser = (userId) =>
  prisma.refreshToken.deleteMany({ where: { userId } });
