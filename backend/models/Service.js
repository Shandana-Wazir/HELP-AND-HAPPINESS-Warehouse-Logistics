import mongoose from 'mongoose';

const localizedString = {
  en: { type: String, default: '', trim: true },
  zh: { type: String, default: '', trim: true },
};

const serviceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Service slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['warehousing', 'logistics'],
      required: [true, 'Service category is required'],
    },
    isCore: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    icon: {
      type: String,
      default: 'Warehouse',
      trim: true,
    },
    image: {
      type: String,
      default: '/images/warehouse-interior.png',
      trim: true,
    },
    imageAlt: localizedString,
    title: {
      en: { type: String, required: true, trim: true },
      zh: { type: String, required: true, trim: true },
    },
    shortDescription: localizedString,
    fullDescription: localizedString,
    highlights: {
      en: [{ type: String, trim: true }],
      zh: [{ type: String, trim: true }],
    },
    seo: {
      title: localizedString,
      description: localizedString,
      h1: localizedString,
      keywords: [{ type: String, trim: true }],
    },
  },
  { timestamps: true }
);

serviceSchema.index({ category: 1, order: 1 });

const Service = mongoose.model('Service', serviceSchema);
export default Service;
