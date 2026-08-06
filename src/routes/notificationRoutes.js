import express from "express";
import { authenticate } from "../middleware/auth.js";
import * as NotificationController from "../controllers/notificationController.js";

const router = express.Router();

/**
 * @openapi
 * /api/notifications:
 *   get:
 *     tags:
 *       - Notifications
 *     summary: List notifications for the authenticated user
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       '200':
 *         description: Notifications retrieved successfully
 */
router.get("/", authenticate, NotificationController.listNotifications);

/**
 * @openapi
 * /api/notifications/{id}/read:
 *   patch:
 *     tags:
 *       - Notifications
 *     summary: Mark a single notification as read
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Notification marked read
 *       '404':
 *         description: Notification not found
 */
router.patch("/:id/read", authenticate, NotificationController.markRead);

/**
 * @openapi
 * /api/notifications/read-all:
 *   patch:
 *     tags:
 *       - Notifications
 *     summary: Mark all notifications as read for the authenticated user
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       '200':
 *         description: All notifications marked read
 */
router.patch("/read-all", authenticate, NotificationController.markAllRead);

export default router;
