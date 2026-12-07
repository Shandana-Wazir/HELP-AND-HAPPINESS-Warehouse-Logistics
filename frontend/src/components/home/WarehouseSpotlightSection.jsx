import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const WarehouseSpotlightSection = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const home = content.home || {};

  return (
    <section className="bg-surface-light py-20 lg:py-24">
      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Cargo Plane & Warehouse Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl shadow-elevated">
              <img
                src={home.spotlightImage || '/images/cargo-plane.jpg'}
                alt={pick(
                  home.spotlightImageAlt,
                  'Cargo freighter and Shanghai hub connecting China storage to global freight'
                )}
                loading="lazy"
                className="h-80 w-full object-cover sm:h-[420px]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 rounded-2xl bg-navy-950/85 px-4 py-3 text-xs text-white backdrop-blur-sm">
                <MapPin className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span>
                  No. 261 Sanbin Road, Shanghai International SME City, Songjiang District
                </span>
              </div>
            </div>
          </div>

          {/* Right Elevated Card matching Pinterest card layout */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-elevated sm:p-10">
              <span className="section-eyebrow">{t.home.spotlight.eyebrow}</span>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
                {t.home.spotlight.titlePrefix}{' '}
                <span className="text-brand-500">{t.home.spotlight.titleAccent}</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.home.spotlight.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.home.spotlight.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-navy-800">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  {t.home.spotlight.ctaPrimary}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn-secondary-light">
                  {t.home.spotlight.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WarehouseSpotlightSection;
