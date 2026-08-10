import prisma from '../config/database.js';
import { success } from '../utils/response.js';

export const createLost = async (req, res, next) => {
  try {
    const data = req.body;
    data.userId = req.user.id;
    const item = await prisma.lostItem.create({ data });
    return success(res, 'Lost item created', { item }, 201);
  } catch (err) { next(err); }
};

export const listLost = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, category, status, location, sort } = req.query;
    const where = {};
    if (search) where.title = { contains: search, mode: 'insensitive' };
    if (category) where.category = category;
    if (status) where.status = status;
    if (location) where.location = { contains: location, mode: 'insensitive' };
    const total = await prisma.lostItem.count({ where });
    const items = await prisma.lostItem.findMany({ where, skip: (page-1)*limit, take: Number(limit), orderBy: { createdAt: sort === 'oldest' ? 'asc' : 'desc' } });
    const totalPages = Math.ceil(total / limit);
    return success(res, 'Lost items', { pagination: { currentPage: Number(page), totalPages, totalItems: total, itemsPerPage: Number(limit) }, items });
  } catch (err) { next(err); }
};

export const getLost = async (req, res, next) => {
  try {
    const item = await prisma.lostItem.findUnique({ where: { id: req.params.id } });
    return success(res, 'Lost item', { item });
  } catch (err) { next(err); }
};
