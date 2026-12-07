import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

const HeroSection = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const home = content.home || {};

  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* Background Photo */}
      <img
        src={home.heroImage || '/images/hero-logistics.jpg'}
        alt={pick(
          home.heroImageAlt,
          'HELP AND HAPPINESS Shanghai warehousing and global logistics operations'
        )}
        className="absolute inset-0 h-full w-full object-cover object-right opacity-85"
      />
      {/* Navy gradient overlay matching Pinterest visual hierarchy */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/40"
        aria-hidden="true"
      />

      <div className="container-shell relative z-10 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-400">
            {pick(home.heroEyebrow)}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            {pick(home.heroTitlePrefix)}{' '}
            <span className="text-brand-500">{pick(home.heroTitleAccent)}</span>
          </h1>

          <p className="mt-4 text-base font-bold tracking-wide text-brand-200 sm:text-lg">
            {pick(home.heroSlogan)}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {pick(home.heroDescription)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/services" className="btn-primary px-7 py-3.5 text-sm sm:text-base">
              {t.home.exploreServices}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link to="/contact" className="btn-secondary-dark px-7 py-3.5 text-sm sm:text-base">
              <MessageSquareQuote className="h-4 w-4 text-brand-400" aria-hidden="true" />
              {t.home.getFreeQuote}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
