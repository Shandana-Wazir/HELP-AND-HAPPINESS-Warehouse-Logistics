import { useCallback, useEffect, useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import api from '../../api/client';
import { useSiteData } from '../../context/SiteDataContext';

const EMPTY_CASE = {
  slug: '',
  category: 'E-commerce Logistics',
  isPlaceholder: true,
  isPublished: true,
  order: 1,
  image: '/images/service-consolidation.jpg',
  titleEn: '',
  titleZh: '',
  industryEn: '',
  industryZh: '',
  reqEn: '',
  reqZh: '',
  challengesEn: '',
  challengesZh: '',
  solutionEn: '',
  solutionZh: '',
  processEn: '',
  processZh: '',
  resultsEn: '',
  resultsZh: '',
};

const AdminCaseStudiesPage = () => {
  const { refreshSiteData } = useSiteData();
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CASE);
  const [saving, setSaving] = useState(false);

  const loadCases = useCallback(async () => {
    try {
      const { data } = await api.get('/case-studies?includeUnpublished=true');
      setItems(data?.data || []);
    } catch (err) {
      console.error('Failed to load case studies:', err);
    }
  }, []);

  useEffect(() => {
    loadCases();
  }, [loadCases]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_CASE);
    setModalOpen(true);
  };

  const openEdit = (cs) => {
    setEditingId(cs._id);
    setForm({
      slug: cs.slug || '',
      category: cs.category || 'E-commerce Logistics',
      isPlaceholder: Boolean(cs.isPlaceholder),
      isPublished: cs.isPublished !== false,
      order: cs.order ?? 1,
      image: cs.image || '/images/service-consolidation.jpg',
      titleEn: cs.title?.en || '',
      titleZh: cs.title?.zh || '',
      industryEn: cs.customerIndustry?.en || '',
      industryZh: cs.customerIndustry?.zh || '',
      reqEn: cs.customerRequirements?.en || '',
      reqZh: cs.customerRequirements?.zh || '',
      challengesEn: cs.challenges?.en || '',
      challengesZh: cs.challenges?.zh || '',
      solutionEn: cs.ourSolution?.en || '',
      solutionZh: cs.ourSolution?.zh || '',
      processEn: (cs.warehouseProcess?.en || []).join('\n'),
      processZh: (cs.warehouseProcess?.zh || []).join('\n'),
      resultsEn: cs.results?.en || '',
      resultsZh: cs.results?.zh || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        slug: form.slug.trim().toLowerCase(),
        category: form.category,
        isPlaceholder: form.isPlaceholder,
        isPublished: form.isPublished,
        order: Number(form.order || 0),
        image: form.image.trim(),
        title: { en: form.titleEn.trim(), zh: form.titleZh.trim() },
        customerIndustry: { en: form.industryEn.trim(), zh: form.industryZh.trim() },
        customerRequirements: { en: form.reqEn.trim(), zh: form.reqZh.trim() },
        challenges: { en: form.challengesEn.trim(), zh: form.challengesZh.trim() },
        ourSolution: { en: form.solutionEn.trim(), zh: form.solutionZh.trim() },
        warehouseProcess: {
          en: form.processEn
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          zh: form.processZh
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
        results: { en: form.resultsEn.trim(), zh: form.resultsZh.trim() },
      };

      if (editingId) {
        await api.put(`/case-studies/${editingId}`, payload);
      } else {
        await api.post('/case-studies', payload);
      }

      setModalOpen(false);
      await Promise.all([loadCases(), refreshSiteData()]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save case study');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this case study?')) return;
    try {
      await api.delete(`/case-studies/${id}`);
      await Promise.all([loadCases(), refreshSiteData()]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete case study');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900">Manage Case Studies</h2>
          <p className="text-sm text-slate-600">
            Publish verified client stories or maintain clearly labeled illustrative frameworks.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Case Study
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {items.map((cs) => (
          <div
            key={cs._id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy-900 px-2.5 py-0.5 text-xs font-bold text-white">
                  {cs.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    cs.isPlaceholder
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {cs.isPlaceholder ? 'Placeholder Framework' : 'Verified Client Case'}
                </span>
                {!cs.isPublished && (
                  <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                    Unpublished
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-base font-bold text-navy-900">{cs.title?.en}</h3>
              <p className="text-xs text-slate-500">{cs.title?.zh}</p>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => openEdit(cs)}
                className="rounded-lg border border-slate-200 p-2 text-navy-700 hover:bg-slate-100"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cs._id)}
                className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-elevated sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-xl font-extrabold text-navy-900">
                {editingId ? 'Edit Case Study' : 'Create Case Study'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Slug *</label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="input-field"
                >
                  <option value="E-commerce Logistics">E-commerce Logistics</option>
                  <option value="International Procurement">International Procurement</option>
                  <option value="Retail & Distribution">Retail &amp; Distribution</option>
                  <option value="International Trade">International Trade</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Title (EN) *</label>
                <input
                  required
                  value={form.titleEn}
                  onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Title (中文) *</label>
                <input
                  required
                  value={form.titleZh}
                  onChange={(e) => setForm({ ...form, titleZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Industry (EN)</label>
                <input
                  value={form.industryEn}
                  onChange={(e) => setForm({ ...form, industryEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Industry (中文)</label>
                <input
                  value={form.industryZh}
                  onChange={(e) => setForm({ ...form, industryZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Requirements (EN)
                </label>
                <textarea
                  rows={2}
                  value={form.reqEn}
                  onChange={(e) => setForm({ ...form, reqEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Requirements (中文)
                </label>
                <textarea
                  rows={2}
                  value={form.reqZh}
                  onChange={(e) => setForm({ ...form, reqZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Challenges (EN)
                </label>
                <textarea
                  rows={2}
                  value={form.challengesEn}
                  onChange={(e) => setForm({ ...form, challengesEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Challenges (中文)
                </label>
                <textarea
                  rows={2}
                  value={form.challengesZh}
                  onChange={(e) => setForm({ ...form, challengesZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Our Solution (EN)
                </label>
                <textarea
                  rows={2}
                  value={form.solutionEn}
                  onChange={(e) => setForm({ ...form, solutionEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Our Solution (中文)
                </label>
                <textarea
                  rows={2}
                  value={form.solutionZh}
                  onChange={(e) => setForm({ ...form, solutionZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Process Steps EN (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.processEn}
                  onChange={(e) => setForm({ ...form, processEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Process Steps 中文 (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.processZh}
                  onChange={(e) => setForm({ ...form, processZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Results (EN)</label>
                <textarea
                  rows={2}
                  value={form.resultsEn}
                  onChange={(e) => setForm({ ...form, resultsEn: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Results (中文)</label>
                <textarea
                  rows={2}
                  value={form.resultsZh}
                  onChange={(e) => setForm({ ...form, resultsZh: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Image URL</label>
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="flex items-center gap-5 pt-5">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-navy-900">
                  <input
                    type="checkbox"
                    checked={form.isPlaceholder}
                    onChange={(e) => setForm({ ...form, isPlaceholder: e.target.checked })}
                  />
                  Placeholder / Illustrative Framework
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-navy-900">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  />
                  Published
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn-secondary-light py-2.5 text-xs"
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-primary py-2.5 text-xs">
                {saving ? 'Saving...' : 'Save Case Study'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminCaseStudiesPage;
