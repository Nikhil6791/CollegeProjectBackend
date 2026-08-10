import express from "express";
import * as LostController from "../controllers/lostController.js";
import { authenticate } from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import { body } from "express-validator";

const router = express.Router();

/**
 * @openapi
 * /api/lost:
 *   post:
 *     tags:
 *       - Lost
 *     summary: Create a lost item report
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - location
 *               - category
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               location:
 *                 type: string
 *               category:
 *                 type: string
 *     responses:
 *       '201':
 *         description: Lost item created
 *       '400':
 *         description: Validation error
 */
router.post(
  "/",
  authenticate,
  [
    body("title").notEmpty(),
    body("description").isLength({ min: 10 }),
    body("location").notEmpty(),
    body("category").notEmpty(),
  ],
  validate,
  LostController.createLost,
);

/**
 * @openapi
 * /api/lost:
 *   get:
 *     tags:
 *       - Lost
 *     summary: List lost items with optional filters
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [oldest, newest]
 *     responses:
 *       '200':
 *         description: List of lost items
 */
router.get("/", LostController.listLost);

/**
 * @openapi
 * /api/lost/{id}:
 *   get:
 *     tags:
 *       - Lost
 *     summary: Get a single lost item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Lost item retrieved
 *       '404':
 *         description: Item not found
 */
router.get("/:id", LostController.getLost);

export default router;
