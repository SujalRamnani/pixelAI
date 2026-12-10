import User from '../models/User.js';
import CreditTransaction from '../models/CreditTransaction.js';

export async function deductCreditsAtomic({ userId, operation, amount = 1, imageId }) {
  const updatedUser = await User.findOneAndUpdate(
    { _id: userId, credits: { $gte: amount } },
    { $inc: { credits: -amount } },
    { new: true }
  );

  if (!updatedUser) {
    const err = new Error('Insufficient credits. Please upgrade your plan.');
    err.statusCode = 402;
    throw err;
  }

  const transaction = await CreditTransaction.create({
    userId,
    operation,
    amount,
    type: 'debit',
    balanceAfter: updatedUser.credits,
    imageId,
  });

  return { credits: updatedUser.credits, transaction };
}

export async function addCreditsAtomic({ userId, operation, amount }) {
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { $inc: { credits: amount } },
    { new: true }
  );

  if (!updatedUser) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  const transaction = await CreditTransaction.create({
    userId,
    operation,
    amount,
    type: 'credit',
    balanceAfter: updatedUser.credits,
  });

  return { credits: updatedUser.credits, transaction };
}
