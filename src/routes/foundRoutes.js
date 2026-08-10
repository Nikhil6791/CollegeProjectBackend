import express from "express";
import * as FoundController from "../controllers/foundController.js";
import { authenticate } from "../middleware/auth.js";
import { body } from "express-validator";
import validate from "../middleware/validate.js";

const router = express.Router();

/**
 * @openapi
 * /api/found:
 *   post:
 *     tags:
 *       - Found
 *     summary: Create a found item report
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
 *         description: Found item created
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
  FoundController.createFound,
);

/**
 * @openapi
 * /api/found:
 *   get:
 *     tags:
 *       - Found
 *     summary: List found items with optional filters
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
 *         description: List of found items
 */
router.get("/", FoundController.listFound);

/**
 * @openapi
 * /api/found/{id}:
 *   get:
 *     tags:
 *       - Found
 *     summary: Get a single found item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Found item retrieved
 *       '404':
 *         description: Item not found
 */
router.get("/:id", FoundController.getFound);

export default router;
