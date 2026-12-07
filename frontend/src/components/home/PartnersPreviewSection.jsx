import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const PartnersPreviewSection = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const home = content.home || {};

  return (
    <section className="bg-navy-950 py-20 text-white lg:py-24">
      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Partnership Card */}
          <div className="lg:col-span-7">
            <span className="section-eyebrow text-brand-400">
              {t.home.partnersPreview.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {t.home.partnersPreview.titlePrefix}{' '}
              <span className="text-brand-500">{t.home.partnersPreview.titleAccent}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {t.home.partnersPreview.description}
            </p>

            <div className="mt-8 rounded-3xl border border-white/15 bg-navy-900/90 p-7 shadow-card">
              <Quote className="h-8 w-8 text-brand-500" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-white">
                {t.home.partnersPreview.cardTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t.home.partnersPreview.cardText}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/case-studies" className="btn-primary py-2.5 text-xs sm:text-sm">
                  {t.home.partnersPreview.ctaCases}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/clients" className="btn-secondary-dark py-2.5 text-xs sm:text-sm">
                  {t.home.partnersPreview.ctaClients}
                </Link>
              </div>
            </div>
          </div>

          {/* Right Warehouse Interior Photo */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-elevated">
              <img
                src={home.warehouseImage || '/images/warehouse-interior.jpg'}
                alt={pick(
                  home.warehouseImageAlt,
                  'HELP AND HAPPINESS Songjiang Shanghai warehouse interior operations'
                )}
                loading="lazy"
                className="h-80 w-full object-cover sm:h-[420px]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersPreviewSection;
