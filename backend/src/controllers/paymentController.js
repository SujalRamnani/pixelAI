import crypto from 'crypto';
import Razorpay from 'razorpay';
import Payment from '../models/Payment.js';
import User from '../models/User.js';
import { PLANS } from '../config/plans.js';
import { addCreditsAtomic } from '../services/creditService.js';

function getRazorpayInstance() {
  const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    const err = new Error(
      'Razorpay credentials are not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.'
    );
    err.statusCode = 500;
    throw err;
  }
  return new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET,
  });
}

// POST /api/payments/create-order
export async function createOrder(req, res, next) {
  try {
    const { planId } = req.body;
    const plan = PLANS[planId];

    if (!plan || plan.id === 'free') {
      res.status(400);
      throw new Error('Invalid paid plan selected');
    }

    const razorpay = getRazorpayInstance();
    const amountInPaise = plan.priceInr * 100;

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `rcpt_${req.user._id}_${Date.now()}`,
      notes: {
        userId: req.user._id.toString(),
        planId: plan.id,
      },
    });

    await Payment.create({
      userId: req.user._id,
      razorpayOrderId: order.id,
      amount: amountInPaise,
      currency: 'INR',
      status: 'created',
      plan: plan.id,
    });

    res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      plan,
    });
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
}

// POST /api/payments/verify
export async function verifyPayment(req, res, next) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      res.status(400);
      throw new Error('Missing Razorpay payment verification fields');
    }

    const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });
    if (!payment) {
      res.status(404);
      throw new Error('Payment order not found');
    }

    if (payment.userId.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to verify this payment');
    }

    // Idempotency: if already paid, return success without duplicating credits
    if (payment.status === 'paid') {
      return res.status(200).json({
        success: true,
        alreadyVerified: true,
        credits: req.user.credits,
        plan: req.user.subscriptionPlan,
      });
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      payment.status = 'failed';
      await payment.save();
      res.status(400);
      throw new Error('Invalid payment signature');
    }

    payment.status = 'paid';
    payment.razorpayPaymentId = razorpay_payment_id;
    await payment.save();

    const plan = PLANS[payment.plan];
    await User.findByIdAndUpdate(req.user._id, {
      subscriptionPlan: plan.id,
      subscriptionStatus: 'active',
    });

    const { credits } = await addCreditsAtomic({
      userId: req.user._id,
      operation: 'plan_upgrade',
      amount: plan.credits,
    });

    res.status(200).json({
      success: true,
      credits,
      plan: plan.id,
      addedCredits: plan.credits,
    });
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
}

// GET /api/payments/history
export async function getPaymentHistory(req, res, next) {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ payments });
  } catch (error) {
    next(error);
  }
}
