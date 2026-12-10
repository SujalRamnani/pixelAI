import express from 'express';
import { getCreditBalance, getCreditHistory } from '../controllers/creditController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/balance', getCreditBalance);
router.get('/history', getCreditHistory);

export default router;
