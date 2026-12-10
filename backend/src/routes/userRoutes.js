import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  getUserCredits,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/credits', protect, getUserCredits);

export default router;
