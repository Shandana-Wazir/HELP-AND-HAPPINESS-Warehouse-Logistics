import { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import api from '../../api/client';
import { useSiteData } from '../../context/SiteDataContext';

const PAGE_LABELS = [
  { key: 'home', label: 'Home Page (/)' },
  { key: 'about', label: 'About Us (/about)' },
  { key: 'services', label: 'Our Services (/services)' },
  { key: 'caseStudies', label: 'Case Studies (/case-studies)' },
  { key: 'clients', label: 'Our Clients (/clients)' },
  { key: 'contact', label: 'Contact Us (/contact)' },
];

const AdminSeoPage = () => {
  const { content, refreshSiteData } = useSiteData();
  const [seoPages, setSeoPages] = useState(content.seo_pages || {});
  const [activePage, setActivePage] = useState('home');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (content.seo_pages) {
      setSeoPages(content.seo_pages);
    }
  }, [content]);

  const current = seoPages[activePage] || {
    title: { en: '', zh: '' },
    description: { en: '', zh: '' },
    h1: { en: '', zh: '' },
    keywords: '',
  };

  const updateField = (field, lang, value) => {
    setSeoPages((prev) => ({
      ...prev,
      [activePage]: {
        ...current,
        [field]: lang ? { ...(current[field] || {}), [lang]: value } : value,
      },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await api.put('/content/seo_pages', { data: seoPages });
      await refreshSiteData();
      setSavedMsg('SEO metadata updated in MongoDB.');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update SEO metadata');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-navy-900">Manage SEO Metadata</h2>
        <p className="text-sm text-slate-600">
          Configure independent SEO Titles, Meta Descriptions, H1 headings, and target keywords for
          every public page.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PAGE_LABELS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setActivePage(item.key);
              setSavedMsg('');
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              activePage === item.key
                ? 'bg-brand-500 text-white'
                : 'border border-slate-200 bg-white text-navy-800 hover:border-brand-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {savedMsg}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-navy-900">SEO Title (EN)</label>
            <input
              value={current.title?.en || ''}
              onChange={(e) => updateField('title', 'en', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy-900">SEO Title (中文)</label>
            <input
              value={current.title?.zh || ''}
              onChange={(e) => updateField('title', 'zh', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy-900">
              Meta Description (EN)
            </label>
            <textarea
              rows={3}
              value={current.description?.en || ''}
              onChange={(e) => updateField('description', 'en', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy-900">
              Meta Description (中文)
            </label>
            <textarea
              rows={3}
              value={current.description?.zh || ''}
              onChange={(e) => updateField('description', 'zh', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy-900">Primary H1 (EN)</label>
            <input
              value={current.h1?.en || ''}
              onChange={(e) => updateField('h1', 'en', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-navy-900">Primary H1 (中文)</label>
            <input
              value={current.h1?.zh || ''}
              onChange={(e) => updateField('h1', 'zh', e.target.value)}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-bold text-navy-900">
              Target Keywords (comma-separated)
            </label>
            <input
              value={current.keywords || ''}
              onChange={(e) => updateField('keywords', null, e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-4">
          <button type="submit" disabled={saving} className="btn-primary py-2.5 text-xs">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save SEO Metadata'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSeoPage;
