import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const CoreServicesSection = () => {
  const { t, pick } = useLanguage();
  const { services } = useSiteData();

  const coreServices = services.filter((s) => s.isCore).slice(0, 4);
  const displayServices = coreServices.length === 4 ? coreServices : services.slice(0, 4);

  const rotations = [
    'lg:-rotate-1 lg:hover:rotate-0',
    'lg:rotate-1 lg:hover:rotate-0 lg:translate-y-3',
    'lg:rotate-1 lg:hover:rotate-0',
    'lg:-rotate-1 lg:hover:rotate-0 lg:translate-y-3',
  ];

  return (
    <section className="bg-surface-light py-20 lg:py-24">
      <div className="container-shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow">{t.home.servicesSection.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              {t.home.servicesSection.titlePrefix}{' '}
              <span className="text-brand-500">{t.home.servicesSection.titleAccent}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.home.servicesSection.description}
            </p>

            <div className="mt-8">
              <Link to="/services" className="btn-primary">
                {t.home.servicesSection.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 Visual Cards matching Pinterest layout */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {displayServices.map((service, idx) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className={`group relative block h-56 overflow-hidden rounded-2xl bg-navy-900 shadow-card transition-all duration-300 hover:shadow-elevated ${
                    rotations[idx % rotations.length]
                  }`}
                >
                  <img
                    src={service.image || '/images/warehouse-interior.jpg'}
                    alt={pick(service.imageAlt, pick(service.title))}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-brand-400">
                      {pick(service.title)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-200">
                      {pick(service.shortDescription)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreServicesSection;
