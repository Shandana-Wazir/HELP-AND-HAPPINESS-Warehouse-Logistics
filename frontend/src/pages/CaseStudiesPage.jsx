import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const CATEGORIES = [
  'All',
  'E-commerce Logistics',
  'International Procurement',
  'Retail & Distribution',
  'International Trade',
];

const CaseStudiesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { t, pick } = useLanguage();
  const { caseStudies, content } = useSiteData();
  const seo = content.seo_pages?.caseStudies || {};

  const filtered =
    selectedCategory === 'All'
      ? caseStudies
      : caseStudies.filter((cs) => cs.category === selectedCategory);

  return (
    <>
      <SeoHead
        title={pick(seo.title, 'Case Studies | HELP AND HAPPINESS Warehouse & Logistics')}
        description={pick(seo.description)}
        keywords={seo.keywords || ''}
        image="/images/service-consolidation.jpg"
      />

      {/* Header */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="container-shell">
          <span className="section-eyebrow text-brand-400">{t.caseStudies.eyebrow}</span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t.caseStudies.title}</h1>
          <p className="mt-3 text-lg font-semibold text-brand-300">{t.caseStudies.subtitle}</p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            {t.caseStudies.intro}
          </p>
        </div>
      </section>

      {/* Transparency Notice & Filter */}
      <section className="bg-surface-light py-16">
        <div className="container-shell">
          <div className="flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm text-navy-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <p>{t.caseStudies.placeholderNotice}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedCategory === category
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-navy-800 hover:border-brand-300'
                }`}
              >
                {category === 'All' ? t.caseStudies.allCategories : category}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">
              No published case studies in this category yet. Check back soon or contact our team
              for solution references.
            </div>
          ) : (
            <div className="mt-10 space-y-8">
              {filtered.map((item) => {
                const steps = pick(item.warehouseProcess, []);
                return (
                  <article
                    key={item._id || item.slug}
                    id={item.slug}
                    className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative min-h-[260px] lg:col-span-4">
                        <img
                          src={item.image || '/images/service-consolidation.jpg'}
                          alt={pick(item.imageAlt, pick(item.title))}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                          <span className="rounded-full bg-navy-950/90 px-3 py-1 text-xs font-bold text-white">
                            {item.category}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              item.isPlaceholder
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-emerald-100 text-emerald-900'
                            }`}
                          >
                            {item.isPlaceholder
                              ? t.caseStudies.placeholderBadge
                              : t.caseStudies.verifiedBadge}
                          </span>
                        </div>
                      </div>

                      <div className="p-7 sm:p-9 lg:col-span-8">
                        <h2 className="text-2xl font-extrabold text-navy-900">
                          {pick(item.title)}
                        </h2>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-500">
                          {t.caseStudies.labels.industry}: {pick(item.customerIndustry)}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                          <div className="rounded-2xl bg-surface-light p-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              {t.caseStudies.labels.requirements}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                              {pick(item.customerRequirements)}
                            </p>
                          </div>

                          <div className="rounded-2xl bg-surface-light p-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              {t.caseStudies.labels.challenges}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                              {pick(item.challenges)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 rounded-2xl border border-slate-200 p-4">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                            {t.caseStudies.labels.solution}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                            {pick(item.ourSolution)}
                          </p>
                        </div>

                        {Array.isArray(steps) && steps.length > 0 && (
                          <div className="mt-5">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              {t.caseStudies.labels.process}
                            </h3>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {steps.map((step) => (
                                <span
                                  key={step}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white"
                                >
                                  <CheckCircle2
                                    className="h-3.5 w-3.5 text-brand-400"
                                    aria-hidden="true"
                                  />
                                  {step}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                          <div className="text-sm text-slate-600">
                            <strong className="text-navy-900">
                              {t.caseStudies.labels.results}:{' '}
                            </strong>
                            {pick(item.results)}
                          </div>
                          <Link to="/contact" className="btn-primary shrink-0 py-2.5 text-xs">
                            {t.nav.getQuote}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CaseStudiesPage;
