
import { Readable } from 'stream';
import Image from '../models/Image.js';
import { configureCloudinary } from '../config/cloudinary.js';

function uploadBufferToCloudinary(buffer, folder) {
  const cloudinary = configureCloudinary();

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload callback error:', error);
          return reject(error);
        }

        if (!result) {
          return reject(new Error('Cloudinary returned an empty upload result.'));
        }

        resolve(result);
      }
    );

    uploadStream.on('error', (error) => {
      console.error('Cloudinary stream error:', error);
      reject(error);
    });

    Readable.from([buffer]).pipe(uploadStream);
  });
}

// POST /api/images/upload
export async function uploadImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'No image file provided.',
      });
    }

    if (!req.file.buffer) {
      return res.status(400).json({
        message: 'Uploaded image buffer is missing.',
      });
    }

    const folder = `pixelai/users/${req.user._id}`;

    const result = await uploadBufferToCloudinary(
      req.file.buffer,
      folder
    );

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: result.secure_url,
      publicId: result.public_id,
      originalFilename: req.file.originalname,
      fileSize: req.file.size,
      format: result.format || 'png',
      width: result.width || 0,
      height: result.height || 0,
      resourceType: result.resource_type || 'image',
    });

    return res.status(201).json({ image });
  } catch (error) {
    console.error('\n========== IMAGE UPLOAD ERROR ==========');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('HTTP code:', error.http_code);
    console.error('Cloudinary error:', error.error);
    console.error('Cloudinary response:', error.response);
    console.error('Full error:', error);
    console.error('========================================\n');

    next(error);
  }
}

// GET /api/images
export async function getImages(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 12)
    );

    const skip = (page - 1) * limit;

    const [images, total] = await Promise.all([
      Image.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Image.countDocuments({ userId: req.user._id }),
    ]);

    return res.status(200).json({
      images,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/images/:id
export async function getImageById(req, res, next) {
  try {
    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        message: 'Image not found.',
      });
    }

    if (image.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Not authorized to access this image.',
      });
    }

    return res.status(200).json({ image });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/images/:id
export async function deleteImage(req, res, next) {
  try {
    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        message: 'Image not found.',
      });
    }

    if (image.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Not authorized to delete this image.',
      });
    }

    const cloudinary = configureCloudinary();

    await cloudinary.uploader.destroy(image.publicId, {
      resource_type: image.resourceType || 'image',
    });

    await image.deleteOne();

    return res.status(200).json({
      message: 'Image deleted successfully',
      id: req.params.id,
    });
  } catch (error) {
    next(error);
  }
}
