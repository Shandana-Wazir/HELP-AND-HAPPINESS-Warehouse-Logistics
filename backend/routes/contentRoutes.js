import express from 'express';
import {
  getAllPublicContent,
  getContentByKey,
  upsertContentByKey,
} from '../controllers/contentController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllPublicContent);
router.get('/:key', getContentByKey);
router.put('/:key', protectAdmin, upsertContentByKey);

export default router;
