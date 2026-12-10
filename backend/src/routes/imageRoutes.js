import express from 'express';
import {
  uploadImage,
  getImages,
  getImageById,
  deleteImage,
} from '../controllers/imageController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadSingleImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/upload', uploadSingleImage, uploadImage);
router.get('/', getImages);
router.get('/:id', getImageById);
router.delete('/:id', deleteImage);

export default router;
