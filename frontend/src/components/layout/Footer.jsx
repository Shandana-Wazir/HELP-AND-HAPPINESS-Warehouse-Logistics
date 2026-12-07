import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const Footer = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();

  const contact = content.contact || {};
  const footer = content.footer || {};

  const whatsappRaw = contact.whatsapp || '+86 18916909892';
  const whatsappDigits = whatsappRaw.replace(/[^0-9]/g, '');
  const emailAddress = contact.email || 'justinahan@helpandhappinesss.com';

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/case-studies', label: t.nav.caseStudies },
    { to: '/clients', label: t.nav.clients },
    { to: '/contact', label: t.nav.contact },
  ];

  const serviceLinks = [
    { to: '/services/china-warehouse-services', label: 'China Warehouse Services', zhLabel: '中国仓储服务' },
    { to: '/services/china-transit-warehouse', label: 'China Transit Warehouse', zhLabel: '中国中转仓' },
    { to: '/services/asia-logistics-hub', label: 'Asia Logistics Hub', zhLabel: '亚洲物流枢纽' },
    { to: '/services/cargo-consolidation', label: 'Cargo Consolidation', zhLabel: '货物集拼' },
    { to: '/services/inventory-management', label: 'Inventory Management', zhLabel: '库存管理' },
    { to: '/services/logistics-distribution', label: 'Logistics & Distribution', zhLabel: '物流与配送' },
  ];

  const { lang } = useLanguage();

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-shell py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="HELP AND HAPPINESS Home">
              <BrandLogo light />
            </Link>
            <p className="mt-4 text-sm font-semibold text-white">
              {contact.companyName || 'HELP AND HAPPINESS WAREHOUSE AND LOGISTICS'}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {pick(footer.tagline, t.brand.tagline)}
            </p>
            <p className="mt-3 text-xs text-slate-400">
              {t.footer.legalNote}: {contact.legalName || 'Shanghai Zhufu International Trading Co., Ltd.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition hover:border-brand-500 hover:text-brand-400"
              >
                <MessageCircle className="h-4 w-4 text-brand-400" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition hover:border-brand-500 hover:text-brand-400"
              >
                <Mail className="h-4 w-4 text-brand-400" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition hover:text-brand-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.serviceLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 transition hover:text-brand-400"
                  >
                    {lang === 'zh' ? item.zhLabel : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactInfo}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span>{contact.contactPerson || 'Justina Han'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span>
                  {pick(
                    contact.address,
                    'No. 261 Sanbin Road, Shanghai International SME City, Songjiang District, Shanghai, China.'
                  )}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <a href={`tel:${whatsappDigits}`} className="hover:text-white">
                  {whatsappRaw}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <a href={`mailto:${emailAddress}`} className="break-all hover:text-white">
                  {emailAddress}
                </a>
              </li>
            </ul>

            <Link to="/contact" className="btn-primary mt-5 w-full justify-center py-2.5 text-xs">
              {t.nav.getQuote}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-950/60">
        <div className="container-shell flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
          <p>
            {pick(
              footer.copyright,
              '© 2026 HELP AND HAPPINESS WAREHOUSE AND LOGISTICS. All Rights Reserved.'
            )}
          </p>
          <div className="flex items-center gap-4">
            <span>{t.footer.privacyNote}</span>
            <Link to="/admin/login" className="text-slate-500 transition hover:text-slate-300">
              {t.nav.adminPortal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
