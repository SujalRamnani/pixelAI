import express from 'express';
import { removeBackground } from '../controllers/toolsController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadSingleImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);
router.post('/background-remover', uploadSingleImage, removeBackground);

export default router;
