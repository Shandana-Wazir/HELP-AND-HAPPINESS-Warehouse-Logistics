import validator from 'validator';

const cleanText = (val, maxLen = 500) => {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
};

export const validateInquiryInput = (req, res, next) => {
  const body = req.body || {};

  // Honeypot anti-spam trap: bots often populate hidden fields
  if (body.website && String(body.website).trim().length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Spam check triggered. Submission rejected.',
    });
  }

  const sanitized = {
    name: cleanText(body.name, 120),
    company: cleanText(body.company, 160),
    country: cleanText(body.country, 100),
    email: cleanText(body.email, 160).toLowerCase(),
    whatsapp: cleanText(body.whatsapp, 60),
    serviceType: cleanText(body.serviceType, 120),
    cargoType: cleanText(body.cargoType, 120),
    volume: cleanText(body.volume, 120),
    storageDuration: cleanText(body.storageDuration, 120),
    destination: cleanText(body.destination, 160),
    requirements: cleanText(body.requirements, 4000),
    language: body.language === 'zh' ? 'zh' : 'en',
  };

  const errors = {};
  const requiredFields = [
    'name',
    'company',
    'country',
    'email',
    'whatsapp',
    'serviceType',
    'cargoType',
    'volume',
    'storageDuration',
    'destination',
    'requirements',
  ];

  for (const field of requiredFields) {
    if (!sanitized[field]) {
      errors[field] = `${field} is required.`;
    }
  }

  if (sanitized.email && !validator.isEmail(sanitized.email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (sanitized.requirements && sanitized.requirements.length < 10) {
    errors.requirements = 'Please describe your requirements in at least 10 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted inquiry fields.',
      errors,
    });
  }

  req.sanitizedInquiry = sanitized;
  return next();
};

export const validateLoginInput = (req, res, next) => {
  const email = cleanText(req.body?.email, 160).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !validator.isEmail(email) || !password) {
    return res.status(400).json({
      success: false,
      message: 'Valid email and password are required.',
    });
  }

  req.sanitizedLogin = { email, password };
  return next();
};
