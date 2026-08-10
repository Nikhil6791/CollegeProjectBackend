import { validationResult } from 'express-validator';
import { error } from '../utils/response.js';

export default function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return error(res, 'Validation failed', errors.array(), 422);
  next();
}
