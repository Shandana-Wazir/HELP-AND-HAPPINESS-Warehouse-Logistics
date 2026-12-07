import { ArrowRight, Boxes, ClipboardCheck, PackageCheck, PackagePlus, Truck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STEP_ICONS = [PackagePlus, ClipboardCheck, Boxes, PackageCheck, Truck];

const ProcessSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-light py-20 lg:py-24">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">{t.home.process.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              {t.home.process.titlePrefix}{' '}
              <span className="text-brand-500">{t.home.process.titleAccent}</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.home.process.description}</p>
          </div>

          <p className="font-accent text-2xl text-navy-700 sm:text-right">
            {t.home.process.scriptNote}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {t.home.process.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const isHighlighted = idx % 2 === 1;
            return (
              <div
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full shadow-sm ${
                      isHighlighted
                        ? 'bg-brand-500 text-white'
                        : 'bg-navy-900 text-white'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  {idx < t.home.process.steps.length - 1 && (
                    <ArrowRight
                      className="hidden h-5 w-5 text-slate-300 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-xs font-extrabold text-brand-600">
                    {step.number}
                  </span>
                  <h3 className="text-base font-bold text-navy-900">{step.title}</h3>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
