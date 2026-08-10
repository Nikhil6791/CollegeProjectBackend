import prisma from '../config/database.js';
import { success } from '../utils/response.js';

export const listNotifications = async (req, res, next) => {
  try {
    const notes = await prisma.notification.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' } });
    return success(res, 'Notifications', { notes });
  } catch (err) { next(err); }
};

export const markRead = async (req, res, next) => {
  try {
    const id = req.params.id;
    await prisma.notification.updateMany({ where: { id, userId: req.user.id }, data: { read: true } });
    return success(res, 'Marked read', {});
  } catch (err) { next(err); }
};

export const markAllRead = async (req, res, next) => {
  try {
    await prisma.notification.updateMany({ where: { userId: req.user.id }, data: { read: true } });
    return success(res, 'All marked read', {});
  } catch (err) { next(err); }
};
