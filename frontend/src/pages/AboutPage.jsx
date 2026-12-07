import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Eye, HeartHandshake, MapPin, Warehouse } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const AboutPage = () => {
  const { t, pick } = useLanguage();
  const { content } = useSiteData();
  const about = content.about || {};
  const seo = content.seo_pages?.about || {};
  const home = content.home || {};

  return (
    <>
      <SeoHead
        title={pick(seo.title, 'About Us | HELP AND HAPPINESS Warehouse & Logistics')}
        description={pick(seo.description)}
        keywords={seo.keywords || ''}
        image={home.warehouseImage || '/images/warehouse-interior.jpg'}
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white">
        <img
          src={home.warehouseImage || '/images/warehouse-interior.jpg'}
          alt={pick(home.warehouseImageAlt, 'HELP AND HAPPINESS warehouse in Songjiang, Shanghai')}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/75"
          aria-hidden="true"
        />
        <div className="container-shell relative z-10">
          <span className="section-eyebrow text-brand-400">{t.about.eyebrow}</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            {pick(about.headline)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {pick(about.profile)}
          </p>
        </div>
      </section>

      {/* Company Profile & Warehouse Operations */}
      <section className="bg-white py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl shadow-elevated">
                <img
                  src={home.warehouseImage || '/images/warehouse-interior.jpg'}
                  alt={pick(home.warehouseImageAlt, 'Songjiang Shanghai Warehouse Facility')}
                  className="h-80 w-full object-cover sm:h-[420px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="section-eyebrow">{t.about.profileTitle}</span>
              <h2 className="mt-3 text-3xl font-extrabold text-navy-900">
                {t.about.warehouseTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {pick(about.profile)}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-surface-light p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{t.about.locationTitle}</h3>
                    <p className="mt-1 text-sm text-slate-600">{pick(about.warehouseAddress)}</p>
                  </div>
                </div>
              </div>

              <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-navy-900">
                {t.about.capabilitiesTitle}
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {t.about.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-navy-800 shadow-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-light py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-navy-900">{t.about.missionTitle}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {pick(about.mission)}
              </p>
            </div>

            <div className="rounded-3xl bg-navy-950 p-8 text-white shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-white">{t.about.visionTitle}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {pick(about.vision)}
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-14">
            <div className="text-center">
              <span className="section-eyebrow">{t.about.valuesTitle}</span>
              <h2 className="mt-2 text-3xl font-extrabold text-navy-900">
                {t.about.valuesTitle}
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(about.values || []).map((val, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-base font-bold text-navy-900">{pick(val)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-16">
        <div className="container-shell">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-950 p-8 text-white sm:flex-row sm:p-12">
            <div className="flex items-center gap-4">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-500 text-white sm:flex">
                <Warehouse className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold">{t.about.ctaTitle}</h2>
                <p className="mt-1 text-sm text-slate-300">{pick(about.warehouseAddress)}</p>
              </div>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              {t.about.ctaButton}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
