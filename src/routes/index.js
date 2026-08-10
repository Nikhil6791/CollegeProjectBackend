import express from 'express';
import authRoutes from './authRoutes.js';
import lostRoutes from './lostRoutes.js';
import foundRoutes from './foundRoutes.js';
import claimRoutes from './claimRoutes.js';
import notificationRoutes from './notificationRoutes.js';

const router = express.Router();
router.use('/auth', authRoutes);
router.use('/lost', lostRoutes);
router.use('/found', foundRoutes);
router.use('/claims', claimRoutes);
router.use('/notifications', notificationRoutes);

export default router;
