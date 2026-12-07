import { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import api from '../../api/client';
import { useSiteData } from '../../context/SiteDataContext';

const AdminContentPage = () => {
  const { content, refreshSiteData } = useSiteData();
  const [sectionKey, setSectionKey] = useState('home');
  const [homeForm, setHomeForm] = useState(content.home || {});
  const [aboutForm, setAboutForm] = useState(content.about || {});
  const [contactForm, setContactForm] = useState(content.contact || {});
  const [footerForm, setFooterForm] = useState(content.footer || {});
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (content.home) setHomeForm(content.home);
    if (content.about) setAboutForm(content.about);
    if (content.contact) setContactForm(content.contact);
    if (content.footer) setFooterForm(content.footer);
  }, [content]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');

    const payloadMap = {
      home: homeForm,
      about: aboutForm,
      contact: contactForm,
      footer: footerForm,
    };

    try {
      await api.put(`/content/${sectionKey}`, { data: payloadMap[sectionKey] });
      await refreshSiteData();
      setSavedNotice(`Saved "${sectionKey}" content to MongoDB.`);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save website content');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-navy-900">Manage Website Content</h2>
        <p className="text-sm text-slate-600">
          Update public website headlines, company profile, contact details, and footer copy in
          both English and Simplified Chinese.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { key: 'home', label: 'Home Hero' },
          { key: 'about', label: 'About Us' },
          { key: 'contact', label: 'Contact Details' },
          { key: 'footer', label: 'Footer Copy' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => {
              setSectionKey(tab.key);
              setSavedNotice('');
            }}
            className={`rounded-full px-5 py-2 text-xs font-bold transition ${
              sectionKey === tab.key
                ? 'bg-brand-500 text-white'
                : 'border border-slate-200 bg-white text-navy-800 hover:border-brand-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {savedNotice}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {sectionKey === 'home' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Eyebrow (EN)
              </label>
              <input
                value={homeForm.heroEyebrow?.en || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroEyebrow: { ...homeForm.heroEyebrow, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Eyebrow (中文)
              </label>
              <input
                value={homeForm.heroEyebrow?.zh || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroEyebrow: { ...homeForm.heroEyebrow, zh: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Title Prefix (EN)
              </label>
              <input
                value={homeForm.heroTitlePrefix?.en || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroTitlePrefix: { ...homeForm.heroTitlePrefix, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Title Accent (EN)
              </label>
              <input
                value={homeForm.heroTitleAccent?.en || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroTitleAccent: { ...homeForm.heroTitleAccent, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Slogan (EN)
              </label>
              <input
                value={homeForm.heroSlogan?.en || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroSlogan: { ...homeForm.heroSlogan, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Slogan (中文)
              </label>
              <input
                value={homeForm.heroSlogan?.zh || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroSlogan: { ...homeForm.heroSlogan, zh: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Description (EN)
              </label>
              <textarea
                rows={3}
                value={homeForm.heroDescription?.en || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroDescription: { ...homeForm.heroDescription, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">
                Hero Description (中文)
              </label>
              <textarea
                rows={3}
                value={homeForm.heroDescription?.zh || ''}
                onChange={(e) =>
                  setHomeForm({
                    ...homeForm,
                    heroDescription: { ...homeForm.heroDescription, zh: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
          </div>
        )}

        {sectionKey === 'about' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Headline (EN)</label>
              <input
                value={aboutForm.headline?.en || ''}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, headline: { ...aboutForm.headline, en: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Headline (中文)</label>
              <input
                value={aboutForm.headline?.zh || ''}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, headline: { ...aboutForm.headline, zh: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Profile (EN)</label>
              <textarea
                rows={3}
                value={aboutForm.profile?.en || ''}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, profile: { ...aboutForm.profile, en: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Profile (中文)</label>
              <textarea
                rows={3}
                value={aboutForm.profile?.zh || ''}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, profile: { ...aboutForm.profile, zh: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Mission (EN)</label>
              <textarea
                rows={2}
                value={aboutForm.mission?.en || ''}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, mission: { ...aboutForm.mission, en: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Vision (EN)</label>
              <textarea
                rows={2}
                value={aboutForm.vision?.en || ''}
                onChange={(e) =>
                  setAboutForm({ ...aboutForm, vision: { ...aboutForm.vision, en: e.target.value } })
                }
                className="input-field"
              />
            </div>
          </div>
        )}

        {sectionKey === 'contact' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Company Name</label>
              <input
                value={contactForm.companyName || ''}
                onChange={(e) => setContactForm({ ...contactForm, companyName: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Legal Name</label>
              <input
                value={contactForm.legalName || ''}
                onChange={(e) => setContactForm({ ...contactForm, legalName: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Contact Person</label>
              <input
                value={contactForm.contactPerson || ''}
                onChange={(e) => setContactForm({ ...contactForm, contactPerson: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">WhatsApp / Mobile</label>
              <input
                value={contactForm.whatsapp || ''}
                onChange={(e) => setContactForm({ ...contactForm, whatsapp: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Email</label>
              <input
                value={contactForm.email || ''}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Address (EN)</label>
              <input
                value={contactForm.address?.en || ''}
                onChange={(e) =>
                  setContactForm({
                    ...contactForm,
                    address: { ...contactForm.address, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
          </div>
        )}

        {sectionKey === 'footer' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Tagline (EN)</label>
              <input
                value={footerForm.tagline?.en || ''}
                onChange={(e) =>
                  setFooterForm({ ...footerForm, tagline: { ...footerForm.tagline, en: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Tagline (中文)</label>
              <input
                value={footerForm.tagline?.zh || ''}
                onChange={(e) =>
                  setFooterForm({ ...footerForm, tagline: { ...footerForm.tagline, zh: e.target.value } })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Copyright (EN)</label>
              <input
                value={footerForm.copyright?.en || ''}
                onChange={(e) =>
                  setFooterForm({
                    ...footerForm,
                    copyright: { ...footerForm.copyright, en: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-navy-900">Copyright (中文)</label>
              <input
                value={footerForm.copyright?.zh || ''}
                onChange={(e) =>
                  setFooterForm({
                    ...footerForm,
                    copyright: { ...footerForm.copyright, zh: e.target.value },
                  })
                }
                className="input-field"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end border-t border-slate-200 pt-4">
          <button type="submit" disabled={saving} className="btn-primary py-2.5 text-xs">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Content Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminContentPage;
