import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import api from '../api/client';
import SeoHead from '../components/common/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const { lang, t, pick } = useLanguage();
  const { content } = useSiteData();
  const contact = content.contact || {};
  const seo = content.seo_pages?.contact || {};

  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });

  const preselectedService = searchParams.get('service') || '';

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      company: '',
      country: '',
      email: '',
      whatsapp: '',
      serviceType: preselectedService,
      cargoType: '',
      volume: '',
      storageDuration: '',
      destination: '',
      requirements: '',
      website: '', // honeypot spam trap
    },
  });

  useEffect(() => {
    if (preselectedService) {
      setValue('serviceType', preselectedService);
    }
  }, [preselectedService, setValue]);

  const onSubmit = async (formData) => {
    setSubmitState({ status: 'idle', message: '' });
    try {
      const response = await api.post('/inquiries', {
        ...formData,
        language: lang,
      });

      setSubmitState({
        status: 'success',
        message: response.data?.message || t.contact.successMessage,
      });
      reset({
        name: '',
        company: '',
        country: '',
        email: '',
        whatsapp: '',
        serviceType: '',
        cargoType: '',
        volume: '',
        storageDuration: '',
        destination: '',
        requirements: '',
        website: '',
      });
    } catch (err) {
      const apiMsg =
        err.response?.data?.message ||
        'Unable to submit your inquiry right now. Please try again or reach us via WhatsApp.';
      setSubmitState({ status: 'error', message: apiMsg });
    }
  };

  const whatsappRaw = contact.whatsapp || '+86 18916909892';
  const digits = whatsappRaw.replace(/[^0-9]/g, '');
  const emailAddress = contact.email || 'justinahan@helpandhappinesss.com';

  return (
    <>
      <SeoHead
        title={pick(seo.title, 'Contact Us | HELP AND HAPPINESS Warehouse & Logistics')}
        description={pick(seo.description)}
        keywords={seo.keywords || ''}
        image="/images/hero-logistics.jpg"
      />

      {/* Hero */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="container-shell">
          <span className="section-eyebrow text-brand-400">{t.contact.eyebrow}</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            {pick(seo.h1, 'Contact Our Shanghai Warehousing & Logistics Team')}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {pick(contact.headline)}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-surface-light py-16 lg:py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Company Info Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-navy-950 p-8 text-white shadow-elevated">
                <h2 className="text-2xl font-extrabold">{t.contact.companyDetailsTitle}</h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {t.contact.companyNameLabel}
                      </p>
                      <p className="mt-0.5 font-semibold text-white">
                        {contact.companyName || 'HELP AND HAPPINESS WAREHOUSE AND LOGISTICS'}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        {t.contact.legalNameLabel}:{' '}
                        <span className="text-slate-200">
                          {contact.legalName || 'Shanghai Zhufu International Trading Co., Ltd.'}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {t.contact.addressLabel}
                      </p>
                      <p className="mt-0.5 leading-relaxed text-slate-200">
                        {pick(
                          contact.address,
                          'No. 261 Sanbin Road, Shanghai International SME City, Songjiang District, Shanghai, China.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {t.contact.contactPersonLabel}
                      </p>
                      <p className="mt-0.5 font-semibold text-white">
                        {contact.contactPerson || 'Justina Han'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {t.contact.whatsappLabel}
                      </p>
                      <a
                        href={`tel:${digits}`}
                        className="mt-0.5 block font-semibold text-white hover:text-brand-400"
                      >
                        {whatsappRaw}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {t.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${emailAddress}`}
                        className="mt-0.5 block break-all font-semibold text-white hover:text-brand-400"
                      >
                        {emailAddress}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${digits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {t.contact.whatsappAction}
                </a>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card sm:p-10">
                <h2 className="text-2xl font-extrabold text-navy-900">{t.contact.formTitle}</h2>
                <p className="mt-2 text-sm text-slate-600">{t.contact.formSubtitle}</p>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-bold">{t.contact.successTitle}</p>
                      <p className="mt-1">{t.contact.successMessage}</p>
                    </div>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <p>{submitState.message}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.name} *
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder={t.contact.placeholders.name}
                        className="input-field"
                        {...register('name', { required: t.contact.validation.required })}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.company} *
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder={t.contact.placeholders.company}
                        className="input-field"
                        {...register('company', { required: t.contact.validation.required })}
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="country" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.country} *
                      </label>
                      <input
                        id="country"
                        type="text"
                        placeholder={t.contact.placeholders.country}
                        className="input-field"
                        {...register('country', { required: t.contact.validation.required })}
                      />
                      {errors.country && (
                        <p className="mt-1 text-xs text-red-600">{errors.country.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.email} *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder={t.contact.placeholders.email}
                        className="input-field"
                        {...register('email', {
                          required: t.contact.validation.required,
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: t.contact.validation.emailInvalid,
                          },
                        })}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="whatsapp" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.whatsapp} *
                      </label>
                      <input
                        id="whatsapp"
                        type="text"
                        placeholder={t.contact.placeholders.whatsapp}
                        className="input-field"
                        {...register('whatsapp', { required: t.contact.validation.required })}
                      />
                      {errors.whatsapp && (
                        <p className="mt-1 text-xs text-red-600">{errors.whatsapp.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="serviceType" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.serviceType} *
                      </label>
                      <select
                        id="serviceType"
                        className="input-field"
                        {...register('serviceType', { required: t.contact.validation.required })}
                      >
                        <option value="">{t.contact.placeholders.serviceType}</option>
                        {t.contact.serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.serviceType && (
                        <p className="mt-1 text-xs text-red-600">{errors.serviceType.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cargoType" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.cargoType} *
                      </label>
                      <input
                        id="cargoType"
                        type="text"
                        placeholder={t.contact.placeholders.cargoType}
                        className="input-field"
                        {...register('cargoType', { required: t.contact.validation.required })}
                      />
                      {errors.cargoType && (
                        <p className="mt-1 text-xs text-red-600">{errors.cargoType.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="volume" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.volume} *
                      </label>
                      <input
                        id="volume"
                        type="text"
                        placeholder={t.contact.placeholders.volume}
                        className="input-field"
                        {...register('volume', { required: t.contact.validation.required })}
                      />
                      {errors.volume && (
                        <p className="mt-1 text-xs text-red-600">{errors.volume.message}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="storageDuration"
                        className="mb-1.5 block text-xs font-bold text-navy-900"
                      >
                        {t.contact.fields.storageDuration} *
                      </label>
                      <select
                        id="storageDuration"
                        className="input-field"
                        {...register('storageDuration', { required: t.contact.validation.required })}
                      >
                        <option value="">{t.contact.placeholders.storageDuration}</option>
                        {t.contact.durationOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.storageDuration && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.storageDuration.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="destination" className="mb-1.5 block text-xs font-bold text-navy-900">
                        {t.contact.fields.destination} *
                      </label>
                      <input
                        id="destination"
                        type="text"
                        placeholder={t.contact.placeholders.destination}
                        className="input-field"
                        {...register('destination', { required: t.contact.validation.required })}
                      />
                      {errors.destination && (
                        <p className="mt-1 text-xs text-red-600">{errors.destination.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requirements" className="mb-1.5 block text-xs font-bold text-navy-900">
                      {t.contact.fields.requirements} *
                    </label>
                    <textarea
                      id="requirements"
                      rows={4}
                      placeholder={t.contact.placeholders.requirements}
                      className="input-field"
                      {...register('requirements', {
                        required: t.contact.validation.required,
                        minLength: {
                          value: 10,
                          message: t.contact.validation.minRequirements,
                        },
                      })}
                    />
                    {errors.requirements && (
                      <p className="mt-1 text-xs text-red-600">{errors.requirements.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center py-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {isSubmitting ? t.contact.submitting : t.contact.submitBtn}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
