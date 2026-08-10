import prisma from '../config/database.js';
import { success } from '../utils/response.js';

export const createClaim = async (req, res, next) => {
  try {
    const { itemType, itemId, message } = req.body;
    const claim = await prisma.claim.create({ data: { itemType, itemId, message, claimerId: req.user.id } });
    // notify owner
    let ownerId = null;
    if (itemType === 'LOST') {
      const itm = await prisma.lostItem.findUnique({ where: { id: itemId } }); ownerId = itm?.userId;
    } else {
      const itm = await prisma.foundItem.findUnique({ where: { id: itemId } }); ownerId = itm?.userId;
    }
    if (ownerId) await prisma.notification.create({ data: { userId: ownerId, title: 'New claim', message: `Your item has a new claim.` } });
    return success(res, 'Claim submitted', { claim }, 201);
  } catch (err) { next(err); }
};
