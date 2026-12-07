import nodemailer from 'nodemailer';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const isSmtpConfigured = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  return Boolean(SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS);
};

export const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

/**
 * Sends a notification email to the company when a client submits an inquiry.
 * Returns { sent: boolean, reason?: string }.
 */
export const sendInquiryNotificationEmail = async (inquiry) => {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      reason: 'SMTP credentials not configured in environment variables.',
    };
  }

  const recipient = process.env.INQUIRY_RECIPIENT_EMAIL || 'justinahan@helpandhappinesss.com';
  const fromName = process.env.EMAIL_FROM_NAME || 'HELP AND HAPPINESS Logistics';
  const fromAddress = process.env.SMTP_USER;

  const transporter = createTransporter();

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0B1D36; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0B1D36; color: #FFFFFF; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Website Inquiry — HELP AND HAPPINESS</h2>
        <p style="margin: 6px 0 0; color: #F26522; font-size: 13px; font-weight: bold;">Shanghai Warehousing & Global Logistics</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 170px;">Name:</td><td>${escapeHtml(inquiry.name)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td>${escapeHtml(inquiry.company)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Country:</td><td>${escapeHtml(inquiry.country)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td>${escapeHtml(inquiry.email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">WhatsApp / Phone:</td><td>${escapeHtml(inquiry.whatsapp)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Service Type:</td><td>${escapeHtml(inquiry.serviceType)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Cargo Type:</td><td>${escapeHtml(inquiry.cargoType)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Estimated Volume:</td><td>${escapeHtml(inquiry.volume)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Storage Duration:</td><td>${escapeHtml(inquiry.storageDuration)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Destination:</td><td>${escapeHtml(inquiry.destination)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Language:</td><td>${escapeHtml(inquiry.language === 'zh' ? 'Simplified Chinese' : 'English')}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background: #F4F6F9; border-radius: 8px;">
          <p style="margin: 0 0 6px; font-weight: bold;">Requirements:</p>
          <p style="margin: 0; white-space: pre-line;">${escapeHtml(inquiry.requirements)}</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    to: recipient,
    replyTo: inquiry.email,
    subject: `[New Logistics Inquiry] ${inquiry.company} — ${inquiry.serviceType}`,
    html,
  });

  return { sent: true };
};
