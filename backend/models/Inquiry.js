import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 120,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: 160,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      maxlength: 160,
    },
    whatsapp: {
      type: String,
      required: [true, 'WhatsApp or phone number is required'],
      trim: true,
      maxlength: 60,
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required'],
      trim: true,
      maxlength: 120,
    },
    cargoType: {
      type: String,
      required: [true, 'Cargo type is required'],
      trim: true,
      maxlength: 120,
    },
    volume: {
      type: String,
      required: [true, 'Estimated volume is required'],
      trim: true,
      maxlength: 120,
    },
    storageDuration: {
      type: String,
      required: [true, 'Storage duration is required'],
      trim: true,
      maxlength: 120,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
      maxlength: 160,
    },
    requirements: {
      type: String,
      required: [true, 'Requirements description is required'],
      trim: true,
      maxlength: 4000,
    },
    language: {
      type: String,
      enum: ['en', 'zh'],
      default: 'en',
    },
    status: {
      type: String,
      enum: ['new', 'in_review', 'quoted', 'closed'],
      default: 'new',
    },
    adminNotes: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    emailNotified: {
      type: Boolean,
      default: false,
    },
    sourceIp: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

inquirySchema.index({ status: 1, createdAt: -1 });

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
