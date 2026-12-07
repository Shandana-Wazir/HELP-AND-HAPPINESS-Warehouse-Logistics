import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const CtaBannerSection = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const home = content.home || {};
  const whatsappRaw = content.contact?.whatsapp || '+86 18916909892';
  const digits = whatsappRaw.replace(/[^0-9]/g, '');

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-surface-light shadow-elevated">
          <img
            src={home.ctaBannerImage || '/images/hero-logistics.jpg'}
            alt={pick(home.ctaBannerImageAlt, 'China logistics truck ready to transport cargo')}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-right opacity-35 sm:opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/45"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
                {t.home.ctaBanner.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.home.ctaBanner.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  {t.home.ctaBanner.primaryBtn}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`https://wa.me/${digits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-light"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {t.home.ctaBanner.whatsappBtn}
                </a>
              </div>
            </div>

            <div className="hidden lg:block lg:text-right">
              <p className="font-accent text-4xl text-navy-900">{t.home.ctaBanner.scriptNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBannerSection;
