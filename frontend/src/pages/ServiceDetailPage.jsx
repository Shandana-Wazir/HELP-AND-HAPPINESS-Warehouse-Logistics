import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import api from '../api/client';
import SeoHead from '../components/common/SeoHead';
import DynamicIcon from '../components/common/DynamicIcon';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const { t, pick } = useLanguage();
  const { services, content } = useSiteData();

  const cached = services.find((s) => s.slug === slug) || null;
  const [service, setService] = useState(cached);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    let active = true;
    const loadService = async () => {
      try {
        const { data } = await api.get(`/services/${slug}`);
        if (active && data?.data) {
          setService(data.data);
        }
      } catch {
        // Keep cached service if available
      } finally {
        if (active) setLoading(false);
      }
    };
    loadService();
    return () => {
      active = false;
    };
  }, [slug]);

  const whatsappRaw = content.contact?.whatsapp || '+86 18916909892';
  const digits = whatsappRaw.replace(/[^0-9]/g, '');

  if (loading && !service) {
    return (
      <div className="container-shell py-24 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container-shell py-24 text-center">
        <h1 className="text-3xl font-extrabold text-navy-900">Service Not Found</h1>
        <Link to="/services" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.serviceDetail.backToServices}
        </Link>
      </div>
    );
  }

  const seoTitle = pick(service.seo?.title, `${pick(service.title)} | HELP AND HAPPINESS`);
  const seoDesc = pick(service.seo?.description, pick(service.shortDescription));
  const h1Text = pick(service.seo?.h1, pick(service.title));
  const highlights = pick(service.highlights, []);

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        keywords={(service.seo?.keywords || []).join(', ')}
        image={service.image || '/images/warehouse-interior.jpg'}
      />

      {/* Header */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white">
        <img
          src={service.image || '/images/warehouse-interior.jpg'}
          alt={pick(service.imageAlt, pick(service.title))}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/75"
          aria-hidden="true"
        />
        <div className="container-shell relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-400 hover:text-brand-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.serviceDetail.backToServices}
          </Link>

          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white">
              <DynamicIcon name={service.icon} className="h-6 w-6" />
            </div>
            <h1 className="text-3xl font-extrabold sm:text-5xl">{h1Text}</h1>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {pick(service.shortDescription)}
          </p>
        </div>
      </section>

      {/* Detail Body */}
      <section className="bg-white py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl shadow-card">
                <img
                  src={service.image || '/images/warehouse-interior.jpg'}
                  alt={pick(service.imageAlt, pick(service.title))}
                  className="h-80 w-full object-cover"
                />
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-extrabold text-navy-900">{pick(service.title)}</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {pick(service.fullDescription)}
                </p>
              </div>

              {Array.isArray(highlights) && highlights.length > 0 && (
                <div className="mt-8 rounded-2xl border border-slate-200 bg-surface-light p-6">
                  <h3 className="text-lg font-bold text-navy-900">
                    {t.serviceDetail.highlightsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-navy-800">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-brand-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar Quote Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl bg-navy-950 p-8 text-white shadow-elevated">
                <h3 className="text-2xl font-extrabold">{t.serviceDetail.requestQuoteTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {t.serviceDetail.requestQuoteDesc}
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title?.en || '')}`}
                    className="btn-primary w-full justify-center"
                  >
                    {t.serviceDetail.ctaButton}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <a
                    href={`https://wa.me/${digits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-dark w-full justify-center"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    {t.serviceDetail.whatsappButton}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailPage;
