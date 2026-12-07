import Service from '../models/Service.js';

export const getServices = async (req, res, next) => {
  try {
    const { category, core, includeInactive } = req.query;
    const filter = {};

    if (includeInactive !== 'true') {
      filter.isActive = true;
    }

    if (category && ['warehousing', 'logistics'].includes(category)) {
      filter.category = category;
    }

    if (core === 'true') {
      filter.isCore = true;
    }

    const services = await Service.find(filter).sort({ order: 1, createdAt: 1 });
    return res.status(200).json({
      success: true,
      data: services,
    });
  } catch (err) {
    return next(err);
  }
};

export const getServiceBySlug = async (req, res, next) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug.toLowerCase() });
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: service,
    });
  } catch (err) {
    return next(err);
  }
};

export const createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    return res.status(201).json({
      success: true,
      data: service,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: service,
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Service deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
};
