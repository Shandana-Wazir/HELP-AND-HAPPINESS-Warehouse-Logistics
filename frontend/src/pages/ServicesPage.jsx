import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import DynamicIcon from '../components/common/DynamicIcon';
import ProcessSection from '../components/home/ProcessSection';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const ServicesPage = () => {
  const { t, pick } = useLanguage();
  const { services, content } = useSiteData();
  const seo = content.seo_pages?.services || {};

  const warehousingServices = services.filter((s) => s.category === 'warehousing');
  const logisticsServices = services.filter((s) => s.category === 'logistics');

  return (
    <>
      <SeoHead
        title={pick(seo.title, 'Our Services | HELP AND HAPPINESS Warehouse & Logistics')}
        description={pick(seo.description)}
        keywords={seo.keywords || ''}
        image="/images/service-consolidation.jpg"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white">
        <img
          src="/images/service-consolidation.jpg"
          alt="Shanghai warehousing and cargo consolidation services"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/75"
          aria-hidden="true"
        />
        <div className="container-shell relative z-10">
          <span className="section-eyebrow text-brand-400">{t.servicesPage.eyebrow}</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            {pick(seo.h1, t.servicesPage.warehousingHeadline)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {t.servicesPage.warehousingIntro}
          </p>
        </div>
      </section>

      {/* Main Category 1: Warehousing */}
      <section className="bg-white py-20">
        <div className="container-shell">
          <div className="max-w-3xl">
            <span className="section-eyebrow">{t.servicesPage.warehousingCategory}</span>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">
              {t.servicesPage.warehousingHeadline}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.servicesPage.warehousingIntro}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {warehousingServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-card"
              >
                <div className="relative h-44 overflow-hidden bg-navy-900">
                  <img
                    src={svc.image || '/images/warehouse-interior.jpg'}
                    alt={pick(svc.imageAlt, pick(svc.title))}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow">
                    <DynamicIcon name={svc.icon} className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-navy-900 group-hover:text-brand-600">
                    {pick(svc.title)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {pick(svc.shortDescription)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-500">
                    {t.servicesPage.viewDetails}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Why Our Warehouse + CTA */}
          <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-surface-light p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-extrabold text-navy-900">
                {t.servicesPage.whyWarehouseTitle}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.servicesPage.whyWarehouseBullets.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-navy-800">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-navy-950 p-6 text-white lg:col-span-5">
              <p className="text-base font-semibold leading-relaxed">
                {t.servicesPage.warehousingCtaCopy}
              </p>
              <Link to="/contact?service=China+Warehouse+Services" className="btn-primary mt-5 w-full">
                {t.servicesPage.warehousingCtaBtn}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Category 2: Logistics & Distribution */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="container-shell">
          <div className="max-w-3xl">
            <span className="section-eyebrow text-brand-400">
              {t.servicesPage.logisticsCategory}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              {t.servicesPage.logisticsHeadline}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {logisticsServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-900 p-6 transition hover:-translate-y-1 hover:border-brand-500/60"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
                    <DynamicIcon name={svc.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white group-hover:text-brand-400">
                    {pick(svc.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {pick(svc.shortDescription)}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-400">
                  {t.servicesPage.viewDetails}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <ProcessSection />

      {/* Bottom Logistics CTA */}
      <section className="bg-white py-16">
        <div className="container-shell">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-surface-light p-8 sm:flex-row sm:items-center sm:p-12">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold text-navy-900">
                {t.servicesPage.logisticsCtaCopy}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact?service=Logistics+%26+Distribution" className="btn-primary">
                {t.servicesPage.logisticsCtaBtn}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn-secondary-light">
                {t.servicesPage.contactTeamBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
