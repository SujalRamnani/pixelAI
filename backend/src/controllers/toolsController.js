import { Readable } from 'stream';
import Image from '../models/Image.js';
import { configureCloudinary } from '../config/cloudinary.js';
import { removeBackgroundWithClearBackdrop } from '../services/clearBackdropService.js';
import { deductCreditsAtomic } from '../services/creditService.js';
import { OPERATION_COSTS } from '../config/plans.js';

function uploadPngBufferToCloudinary(buffer, folder) {
  const cloudinary = configureCloudinary();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image', format: 'png' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    Readable.from(buffer).pipe(stream);
  });
}

// POST /api/tools/background-remover
export async function removeBackground(req, res, next) {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error('Image file is required under field "image"');
    }

    if (req.user.credits < 1) {
      res.status(402);
      throw new Error('Insufficient credits. Please upgrade your plan.');
    }

    // 1. Call ClearBackdrop API with multipart/form-data
    const pngBuffer = await removeBackgroundWithClearBackdrop(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype
    );

    // 2. Upload transparent PNG to Cloudinary
    const folder = `pixelai/users/${req.user._id}/processed`;
    const cloudResult = await uploadPngBufferToCloudinary(pngBuffer, folder);
    const originalUrl = req.body?.imageUrl || cloudResult.secure_url;

    // 3. Save to Image history
    const savedImage = await Image.create({
      userId: req.user._id,
      originalImageUrl: originalUrl,
      processedImageUrl: cloudResult.secure_url,
      publicId: cloudResult.public_id,
      originalFilename: `nobg-${req.file.originalname || Date.now()}.png`,
      fileSize: cloudResult.bytes || pngBuffer.length,
      format: 'png',
      width: cloudResult.width || 0,
      height: cloudResult.height || 0,
      operation: 'bg_remove',
    });

    // 4. Deduct credits atomically only after all steps succeed
    const { credits } = await deductCreditsAtomic({
      userId: req.user._id,
      operation: 'bg_remove',
      amount: OPERATION_COSTS.bg_remove,
      imageId: savedImage._id,
    });

    res.status(200).json({
      originalImageUrl: originalUrl,
      processedImageUrl: cloudResult.secure_url,
      image: savedImage,
      credits,
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
}
