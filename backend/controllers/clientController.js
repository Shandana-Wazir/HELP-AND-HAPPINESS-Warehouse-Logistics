import Client from '../models/Client.js';

/**
 * Public endpoint strictly returns only clients where isAuthorized === true.
 */
export const getPublicClients = async (_req, res, next) => {
  try {
    const clients = await Client.find({ isAuthorized: true }).sort({ order: 1, createdAt: 1 });
    return res.status(200).json({
      success: true,
      data: clients,
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * Admin endpoint returns all partner entries including pending-authorization records.
 */
export const getAllClientsAdmin = async (_req, res, next) => {
  try {
    const clients = await Client.find().sort({ order: 1, createdAt: 1 });
    return res.status(200).json({
      success: true,
      data: clients,
    });
  } catch (err) {
    return next(err);
  }
};

export const createClient = async (req, res, next) => {
  try {
    const client = await Client.create(req.body);
    return res.status(201).json({
      success: true,
      data: client,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateClient = async (req, res, next) => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client partner record not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: client,
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteClient = async (req, res, next) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client partner record not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Client partner deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
};
