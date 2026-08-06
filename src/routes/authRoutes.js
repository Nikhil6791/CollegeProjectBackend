import express from "express";
import * as AuthController from "../controllers/authController.js";
import { body } from "express-validator";
import validate from "../middleware/validate.js";

const router = express.Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       '201':
 *         description: Registered successfully
 *       '400':
 *         description: Validation error or duplicate email
 */
router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  validate,
  AuthController.register,
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validate,
  AuthController.login,
);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Login a user and return access tokens
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Logged in successfully
 *       '400':
 *         description: Invalid credentials
 */
router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validate,
  AuthController.login,
);

/**
 * @openapi
 * /api/auth/refresh:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Refresh access token using refresh token cookie
 *     responses:
 *       '200':
 *         description: Token refreshed successfully
 *       '400':
 *         description: Invalid or missing refresh token
 */
router.post("/refresh", AuthController.refresh);

/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Logout the current user and clear auth cookies
 *     responses:
 *       '200':
 *         description: Logged out successfully
 */
router.post("/logout", AuthController.logout);

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     tags:
 *       - Auth
 *     summary: Get the authenticated user's profile
 *     responses:
 *       '200':
 *         description: User profile retrieved
 *       '401':
 *         description: Authentication required
 */
router.get("/me", AuthController.me);

export default router;
