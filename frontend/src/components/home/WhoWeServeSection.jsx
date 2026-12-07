import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const WhoWeServeSection = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const industries = content.home?.whoWeServe || [];

  return (
    <section className="bg-navy-950 py-20 text-white lg:py-24">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow text-brand-400">
              {t.home.whoWeServe.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {t.home.whoWeServe.titlePrefix}{' '}
              <span className="text-brand-500">{t.home.whoWeServe.titleAccent}</span>
            </h2>
            <p className="mt-3 text-base text-slate-300">{t.home.whoWeServe.description}</p>
          </div>

          <Link to="/services" className="btn-primary shrink-0 self-start sm:self-auto">
            {t.home.whoWeServe.viewServices}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, idx) => (
            <div
              key={idx}
              className="group relative h-60 overflow-hidden rounded-2xl border border-white/10 bg-navy-900"
            >
              <img
                src={item.image || '/images/warehouse-interior.jpg'}
                alt={pick(item.title)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-brand-400">
                  {pick(item.title)}
                </h3>
                <p className="mt-1 text-xs text-slate-300">{pick(item.subtitle)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeServeSection;
