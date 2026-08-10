import prisma from '../config/database.js';
import { success } from '../utils/response.js';

export const createFound = async (req, res, next) => {
  try {
    const data = req.body; data.userId = req.user.id;
    const item = await prisma.foundItem.create({ data });
    return success(res, 'Found item created', { item }, 201);
  } catch (err) { next(err); }
};

export const listFound = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, category, status, location, sort } = req.query;
    const where = {};
    if (search) where.title = { contains: search, mode: 'insensitive' };
    if (category) where.category = category;
    if (status) where.status = status;
    if (location) where.location = { contains: location, mode: 'insensitive' };
    const total = await prisma.foundItem.count({ where });
    const items = await prisma.foundItem.findMany({ where, skip: (page-1)*limit, take: Number(limit), orderBy: { createdAt: sort === 'oldest' ? 'asc' : 'desc' } });
    const totalPages = Math.ceil(total / limit);
    return success(res, 'Found items', { pagination: { currentPage: Number(page), totalPages, totalItems: total, itemsPerPage: Number(limit) }, items });
  } catch (err) { next(err); }
};

export const getFound = async (req, res, next) => {
  try {
    const item = await prisma.foundItem.findUnique({ where: { id: req.params.id } });
    return success(res, 'Found item', { item });
  } catch (err) { next(err); }
};
