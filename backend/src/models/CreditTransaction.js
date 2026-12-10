import mongoose from 'mongoose';

const creditTransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    operation: {
      type: String,
      required: true,
      enum: [
        'bg_remove',
        'resize',
        'compress',
        'filter',
        'convert',
        'signup_bonus',
        'plan_upgrade',
        'refund',
      ],
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    type: {
      type: String,
      required: true,
      enum: ['debit', 'credit'],
    },
    balanceAfter: {
      type: Number,
      required: true,
      min: 0,
    },
    imageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Image',
    },
  },
  {
    timestamps: true,
  }
);

creditTransactionSchema.index({ userId: 1, createdAt: -1 });

const CreditTransaction = mongoose.model('CreditTransaction', creditTransactionSchema);
export default CreditTransaction;
