import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    originalImageUrl: {
      type: String,
      required: true,
    },
    processedImageUrl: {
      type: String,
      default: '',
    },
    operation: {
      type: String,
      default: 'upload',
    },
    publicId: {
      type: String,
      required: true,
    },
    originalFilename: {
      type: String,
      required: true,
      trim: true,
    },
    fileSize: {
      type: Number,
      required: true,
      min: 0,
    },
    format: {
      type: String,
      required: true,
      lowercase: true,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    resourceType: {
      type: String,
      default: 'image',
    },
  },
  {
    timestamps: true,
  }
);

imageSchema.index({ userId: 1, createdAt: -1 });

const Image = mongoose.model('Image', imageSchema);
export default Image;
