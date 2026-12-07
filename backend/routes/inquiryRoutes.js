import express from 'express';
import {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  deleteInquiry,
} from '../controllers/inquiryController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateInquiryInput } from '../middleware/validateMiddleware.js';
import { inquiryRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = express.Router();

router.post('/', inquiryRateLimiter, validateInquiryInput, createInquiry);

router.get('/', protectAdmin, getInquiries);
router.get('/:id', protectAdmin, getInquiryById);
router.patch('/:id', protectAdmin, updateInquiryStatus);
router.delete('/:id', protectAdmin, deleteInquiry);

export default router;
