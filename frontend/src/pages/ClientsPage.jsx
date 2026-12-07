import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const ClientsPage = () => {
  const { t, pick } = useLanguage();
  const { clients, content } = useSiteData();
  const seo = content.seo_pages?.clients || {};

  // Strictly display only clients explicitly marked isAuthorized === true
  const authorizedClients = clients.filter((c) => c.isAuthorized === true);

  return (
    <>
      <SeoHead
        title={pick(seo.title, 'Our Clients | HELP AND HAPPINESS Warehouse & Logistics')}
        description={pick(seo.description)}
        keywords={seo.keywords || ''}
        image="/images/warehouse-interior.jpg"
      />

      {/* Hero */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="container-shell">
          <span className="section-eyebrow text-brand-400">{t.clients.eyebrow}</span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t.clients.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {t.clients.intro}
          </p>
          <p className="mt-3 text-sm font-semibold text-brand-300">
            {t.clients.supportingLine}
          </p>
        </div>
      </section>

      {/* Authorized Partners Section */}
      <section className="bg-white py-20">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">{t.clients.eyebrow}</span>
              <h2 className="mt-2 text-3xl font-extrabold text-navy-900">
                {t.clients.authorizedTitle}
              </h2>
            </div>
            <Link to="/contact" className="btn-primary self-start sm:self-auto">
              {t.clients.ctaButton}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {authorizedClients.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {authorizedClients.map((partner) => (
                <div
                  key={partner._id || pick(partner.name)}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-surface-light p-6 shadow-sm"
                >
                  <div>
                    <div className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-white p-4">
                      {partner.logoUrl ? (
                        <img
                          src={partner.logoUrl}
                          alt={pick(partner.logoAlt, pick(partner.name))}
                          className="max-h-16 max-w-full object-contain"
                        />
                      ) : (
                        <div className="flex items-center gap-2 text-navy-900">
                          <Building2 className="h-6 w-6 text-brand-500" aria-hidden="true" />
                          <span className="text-lg font-extrabold">{pick(partner.name)}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-navy-900">{pick(partner.name)}</h3>
                    {pick(partner.industry) && (
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                        {pick(partner.industry)}
                      </p>
                    )}
                    {pick(partner.description) && (
                      <p className="mt-2 text-sm text-slate-600">{pick(partner.description)}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-surface-light p-10 text-center">
              <Building2 className="mx-auto h-10 w-10 text-brand-500" aria-hidden="true" />
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                {t.clients.emptyAuthorized}
              </p>
            </div>
          )}

          {/* Brand & Logo Authorization Governance */}
          <div className="mt-12 rounded-3xl border border-slate-200 bg-navy-950 p-8 text-white sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500 text-white">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{t.clients.governanceTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {t.clients.governanceDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ClientsPage;
