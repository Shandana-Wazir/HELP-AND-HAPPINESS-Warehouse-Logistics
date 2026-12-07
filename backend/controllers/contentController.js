import WebsiteContent from '../models/WebsiteContent.js';

export const getAllPublicContent = async (_req, res, next) => {
  try {
    const docs = await WebsiteContent.find().sort({ key: 1 });
    const mapped = {};
    for (const doc of docs) {
      mapped[doc.key] = doc.data;
    }

    return res.status(200).json({
      success: true,
      data: mapped,
    });
  } catch (err) {
    return next(err);
  }
};

export const getContentByKey = async (req, res, next) => {
  try {
    const doc = await WebsiteContent.findOne({ key: req.params.key.toLowerCase() });
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Content block not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: doc,
    });
  } catch (err) {
    return next(err);
  }
};

export const upsertContentByKey = async (req, res, next) => {
  try {
    const key = req.params.key.toLowerCase();
    const { data } = req.body || {};

    if (!data || typeof data !== 'object') {
      return res.status(400).json({
        success: false,
        message: 'A valid content data object is required.',
      });
    }

    const updated = await WebsiteContent.findOneAndUpdate(
      { key },
      {
        key,
        data,
        updatedBy: req.admin?._id || null,
      },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
};
