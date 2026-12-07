import Inquiry from '../models/Inquiry.js';
import { sendInquiryNotificationEmail } from '../utils/emailService.js';

export const createInquiry = async (req, res, next) => {
  try {
    const payload = {
      ...req.sanitizedInquiry,
      sourceIp: req.ip || '',
    };

    const inquiry = await Inquiry.create(payload);

    let emailNotified = false;
    try {
      const emailResult = await sendInquiryNotificationEmail(inquiry);
      emailNotified = Boolean(emailResult?.sent);
      if (emailNotified) {
        inquiry.emailNotified = true;
        await inquiry.save();
      }
    } catch (emailErr) {
      // Do not fail inquiry persistence if SMTP delivery encounters a transient error
      console.error('Inquiry email notification error:', emailErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Your inquiry has been received. Our Shanghai team will respond shortly.',
      data: {
        id: inquiry._id,
        createdAt: inquiry.createdAt,
        emailNotified,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && ['new', 'in_review', 'quoted', 'closed'].includes(status)) {
      filter.status = status;
    }

    if (search && String(search).trim()) {
      const term = String(search).trim();
      const regex = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { name: regex },
        { company: regex },
        { email: regex },
        { country: regex },
        { serviceType: regex },
      ];
    }

    const [inquiries, totalCount, newCount, inReviewCount, quotedCount] = await Promise.all([
      Inquiry.find(filter).sort({ createdAt: -1 }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Inquiry.countDocuments({ status: 'in_review' }),
      Inquiry.countDocuments({ status: 'quoted' }),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        total: totalCount,
        new: newCount,
        in_review: inReviewCount,
        quoted: quotedCount,
      },
      data: inquiries,
    });
  } catch (err) {
    return next(err);
  }
};

export const getInquiryById = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: inquiry,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body || {};
    const update = {};

    if (status !== undefined) {
      if (!['new', 'in_review', 'quoted', 'closed'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid inquiry status value.',
        });
      }
      update.status = status;
    }

    if (adminNotes !== undefined) {
      update.adminNotes = String(adminNotes).trim().slice(0, 2000);
    }

    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: inquiry,
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Inquiry deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
};
