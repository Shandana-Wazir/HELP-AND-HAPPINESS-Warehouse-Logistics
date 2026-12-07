import CaseStudy from '../models/CaseStudy.js';

export const getCaseStudies = async (req, res, next) => {
  try {
    const { category, includeUnpublished } = req.query;
    const filter = {};

    if (includeUnpublished !== 'true') {
      filter.isPublished = true;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    const cases = await CaseStudy.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json({
      success: true,
      data: cases,
    });
  } catch (err) {
    return next(err);
  }
};

export const getCaseStudyBySlug = async (req, res, next) => {
  try {
    const item = await CaseStudy.findOne({ slug: req.params.slug.toLowerCase() });
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Case study not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

export const createCaseStudy = async (req, res, next) => {
  try {
    const item = await CaseStudy.create(req.body);
    return res.status(201).json({
      success: true,
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateCaseStudy = async (req, res, next) => {
  try {
    const item = await CaseStudy.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Case study not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteCaseStudy = async (req, res, next) => {
  try {
    const item = await CaseStudy.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Case study not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Case study deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
};
