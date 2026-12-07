import mongoose from 'mongoose';

const localizedString = {
  en: { type: String, default: '', trim: true },
  zh: { type: String, default: '', trim: true },
};

const clientSchema = new mongoose.Schema(
  {
    name: {
      en: { type: String, required: true, trim: true },
      zh: { type: String, required: true, trim: true },
    },
    industry: localizedString,
    description: localizedString,
    logoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    logoAlt: localizedString,
    websiteUrl: {
      type: String,
      default: '',
      trim: true,
    },
    isAuthorized: {
      type: Boolean,
      default: false,
    },
    authorizationNote: {
      type: String,
      default: 'Logo display requires written partner authorization.',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

clientSchema.index({ isAuthorized: 1, order: 1 });

const Client = mongoose.model('Client', clientSchema);
export default Client;
