import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';
import DynamicIcon from '../common/DynamicIcon';

const WhyChooseUsSection = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const home = content.home || {};
  const items = home.whyChooseUs || [];

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Grid */}
          <div className="lg:col-span-6">
            <span className="section-eyebrow">{t.home.whyChooseUs.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              {t.home.whyChooseUs.titlePrefix}{' '}
              <span className="text-brand-500">{t.home.whyChooseUs.titleAccent}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.home.whyChooseUs.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-surface-light/70 p-4 transition hover:border-brand-200 hover:bg-white hover:shadow-card"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white shadow-sm">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{pick(item.title)}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {pick(item.description)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link to="/about" className="btn-primary">
                {t.home.whyChooseUs.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Ocean Cargo Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl shadow-elevated">
              <img
                src={home.whyChooseImage || '/images/cargo-ship.jpg'}
                alt={pick(
                  home.whyChooseImageAlt,
                  'Container vessel loading China export cargo at deep-water port'
                )}
                loading="lazy"
                className="h-[420px] w-full object-cover sm:h-[490px]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-tr from-navy-950/50 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 px-5 py-3 shadow-card backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
                  Songjiang District · Shanghai
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy-900">
                  Direct Warehouse &amp; Export Coordination
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
