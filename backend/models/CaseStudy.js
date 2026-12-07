import mongoose from 'mongoose';

const localizedString = {
  en: { type: String, default: '', trim: true },
  zh: { type: String, default: '', trim: true },
};

const caseStudySchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Case study slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'E-commerce Logistics',
        'International Procurement',
        'Retail & Distribution',
        'International Trade',
      ],
      required: [true, 'Category is required'],
    },
    isPlaceholder: {
      type: Boolean,
      default: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default: '/images/service-consolidation.png',
      trim: true,
    },
    imageAlt: localizedString,
    title: {
      en: { type: String, required: true, trim: true },
      zh: { type: String, required: true, trim: true },
    },
    customerIndustry: localizedString,
    customerRequirements: localizedString,
    challenges: localizedString,
    ourSolution: localizedString,
    warehouseProcess: {
      en: [{ type: String, trim: true }],
      zh: [{ type: String, trim: true }],
    },
    results: localizedString,
    seo: {
      title: localizedString,
      description: localizedString,
      h1: localizedString,
    },
  },
  { timestamps: true }
);

caseStudySchema.index({ category: 1, order: 1 });

const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);
export default CaseStudy;
