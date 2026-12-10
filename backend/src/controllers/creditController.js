import CreditTransaction from '../models/CreditTransaction.js';
import { PLANS } from '../config/plans.js';

// GET /api/credits/balance
export async function getCreditBalance(req, res) {
  res.status(200).json({
    credits: req.user.credits,
    plan: req.user.subscriptionPlan,
    subscriptionStatus: req.user.subscriptionStatus,
    plans: Object.values(PLANS),
  });
}

// GET /api/credits/history
export async function getCreditHistory(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const skip = (page - 1) * limit;

    const [transactions, total] = await Promise.all([
      CreditTransaction.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      CreditTransaction.countDocuments({ userId: req.user._id }),
    ]);

    res.status(200).json({
      transactions,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
}
