import { Combine, ClipboardCheck, Globe2, Warehouse } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STRIP_ICONS = [Warehouse, Combine, ClipboardCheck, Globe2];

const FeatureStrip = () => {
  const { t } = useLanguage();

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="container-shell py-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
          {t.home.featureStrip.map((item, idx) => {
            const Icon = STRIP_ICONS[idx % STRIP_ICONS.length];
            return (
              <div
                key={item.title}
                className={`flex items-center gap-4 ${idx > 0 ? 'lg:pl-6' : ''}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 ring-1 ring-brand-200/70">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-navy-900">{item.title}</h2>
                  <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;
