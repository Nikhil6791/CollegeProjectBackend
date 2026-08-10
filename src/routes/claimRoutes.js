import express from "express";
import { authenticate } from "../middleware/auth.js";
import * as ClaimController from "../controllers/claimController.js";
import { body } from "express-validator";
import validate from "../middleware/validate.js";

const router = express.Router();

/**
 * @openapi
 * /api/claims:
 *   post:
 *     tags:
 *       - Claims
 *     summary: Create a claim for a lost or found item
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - itemType
 *               - itemId
 *               - message
 *             properties:
 *               itemType:
 *                 type: string
 *                 enum: [LOST, FOUND]
 *               itemId:
 *                 type: integer
 *               message:
 *                 type: string
 *     responses:
 *       '201':
 *         description: Claim submitted successfully
 *       '400':
 *         description: Validation error
 */
router.post(
  "/",
  authenticate,
  [
    body("itemType").isIn(["LOST", "FOUND"]),
    body("itemId").notEmpty(),
    body("message").isLength({ min: 5 }),
  ],
  validate,
  ClaimController.createClaim,
);

export default router;
