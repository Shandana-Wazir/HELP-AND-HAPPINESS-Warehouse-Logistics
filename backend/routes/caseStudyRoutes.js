import express from 'express';
import {
  getCaseStudies,
  getCaseStudyBySlug,
  createCaseStudy,
  updateCaseStudy,
  deleteCaseStudy,
} from '../controllers/caseStudyController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getCaseStudies);
router.get('/:slug', getCaseStudyBySlug);

router.post('/', protectAdmin, createCaseStudy);
router.put('/:id', protectAdmin, updateCaseStudy);
router.delete('/:id', protectAdmin, deleteCaseStudy);

export default router;
