import { cloudinary, configureCloudinary } from '../config/cloudinary.js';

export const getUploadStatus = (_req, res) => {
  const configured = configureCloudinary();
  return res.status(200).json({
    success: true,
    cloudinaryConfigured: configured,
  });
};

export const uploadImage = async (req, res, next) => {
  try {
    if (!configureCloudinary()) {
      return res.status(503).json({
        success: false,
        message:
          'Cloudinary credentials are not configured in backend/.env. Configure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to upload new images.',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please attach an image file (JPG, PNG, or WebP).',
      });
    }

    const folder = req.body?.folder || 'help-and-happiness';

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (error, uploaded) => {
          if (error) reject(error);
          else resolve(uploaded);
        }
      );

      uploadStream.end(req.file.buffer);
    });

    return res.status(201).json({
      success: true,
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      },
    });
  } catch (err) {
    return next(err);
  }
};
