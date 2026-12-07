import express from 'express';
import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
  changeAdminPassword,
} from '../controllers/authController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateLoginInput } from '../middleware/validateMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = express.Router();

// Note: No public admin registration route for security. Use `npm run create-admin` CLI.
router.post('/login', authRateLimiter, validateLoginInput, loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', protectAdmin, getCurrentAdmin);
router.put('/password', protectAdmin, changeAdminPassword);

export default router;
