import express from 'express';
import { googleAuth, getMe, logoutUser } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/google', googleAuth);
router.get('/me', protect, getMe);
router.post('/logout', protect, logoutUser);

export default router;
