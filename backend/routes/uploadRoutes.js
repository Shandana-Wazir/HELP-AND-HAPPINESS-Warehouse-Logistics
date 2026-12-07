import express from 'express';
import multer from 'multer';
import { uploadImage, getUploadStatus } from '../controllers/uploadController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      const err = new Error('Only JPG, PNG, WebP, and SVG image files are supported.');
      err.statusCode = 400;
      cb(err);
    }
  },
});

router.get('/status', protectAdmin, getUploadStatus);
router.post('/', protectAdmin, upload.single('image'), uploadImage);

export default router;
