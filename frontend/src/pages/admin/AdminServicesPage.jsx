import { useCallback, useEffect, useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import api from '../../api/client';
import { useSiteData } from '../../context/SiteDataContext';

const EMPTY_FORM = {
  slug: '',
  category: 'warehousing',
  isCore: false,
  isActive: true,
  order: 10,
  icon: 'Warehouse',
  image: '/images/warehouse-interior.jpg',
  titleEn: '',
  titleZh: '',
  shortEn: '',
  shortZh: '',
  fullEn: '',
  fullZh: '',
  highlightsEn: '',
  highlightsZh: '',
  imageAltEn: '',
  imageAltZh: '',
};

const AdminServicesPage = () => {
  const { refreshSiteData } = useSiteData();
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadServices = useCallback(async () => {
    try {
      const { data } = await api.get('/services?includeInactive=true');
      setServices(data?.data || []);
    } catch (err) {
      console.error('Failed to load services:', err);
    }
  }, []);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditingId(svc._id);
    setForm({
      slug: svc.slug || '',
      category: svc.category || 'warehousing',
      isCore: Boolean(svc.isCore),
      isActive: svc.isActive !== false,
      order: svc.order ?? 0,
      icon: svc.icon || 'Warehouse',
      image: svc.image || '/images/warehouse-interior.jpg',
      titleEn: svc.title?.en || '',
      titleZh: svc.title?.zh || '',
      shortEn: svc.shortDescription?.en || '',
      shortZh: svc.shortDescription?.zh || '',
      fullEn: svc.fullDescription?.en || '',
      fullZh: svc.fullDescription?.zh || '',
      highlightsEn: (svc.highlights?.en || []).join('\n'),
      highlightsZh: (svc.highlights?.zh || []).join('\n'),
      imageAltEn: svc.imageAlt?.en || '',
      imageAltZh: svc.imageAlt?.zh || '',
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
        isCore: form.isCore,
        isActive: form.isActive,
        order: Number(form.order || 0),
        icon: form.icon.trim() || 'Warehouse',
        image: form.image.trim() || '/images/warehouse-interior.jpg',
        imageAlt: { en: form.imageAltEn.trim(), zh: form.imageAltZh.trim() },
        title: { en: form.titleEn.trim(), zh: form.titleZh.trim() },
        shortDescription: { en: form.shortEn.trim(), zh: form.shortZh.trim() },
        fullDescription: { en: form.fullEn.trim(), zh: form.fullZh.trim() },
        highlights: {
          en: form.highlightsEn
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          zh: form.highlightsZh
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      };

      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
      } else {
        await api.post('/services', payload);
      }

      setModalOpen(false);
      await Promise.all([loadServices(), refreshSiteData()]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service permanently?')) return;
    try {
      await api.delete(`/services/${id}`);
      await Promise.all([loadServices(), refreshSiteData()]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete service');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900">Manage Services</h2>
          <p className="text-sm text-slate-600">
            Add, edit, or delete Warehousing and Logistics &amp; Distribution services (EN &amp; 中文).
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Service (EN / 中文)</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Core Home</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((svc) => (
                <tr key={svc._id} className="hover:bg-surface-light/60">
                  <td className="px-5 py-4">
                    <p className="font-bold text-navy-900">{svc.title?.en}</p>
                    <p className="text-xs text-slate-500">
                      {svc.title?.zh} · <code className="text-[11px]">/services/{svc.slug}</code>
                    </p>
                  </td>
                  <td className="px-5 py-4 capitalize text-slate-700">{svc.category}</td>
                  <td className="px-5 py-4">
                    {svc.isCore ? (
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-600">
                        Core
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Standard</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        svc.isActive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {svc.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(svc)}
                        className="rounded-lg border border-slate-200 p-2 text-navy-700 hover:bg-slate-100"
                        aria-label="Edit service"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(svc._id)}
                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                        aria-label="Delete service"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-elevated sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-xl font-extrabold text-navy-900">
                {editingId ? 'Edit Service' : 'Create New Service'}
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
                <label className="mb-1 block text-xs font-bold text-navy-900">URL Slug *</label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="china-warehouse-services"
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
                  <option value="warehousing">Warehousing</option>
                  <option value="logistics">Logistics &amp; Distribution</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">Title (English) *</label>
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
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Short Description (English)
                </label>
                <textarea
                  rows={2}
                  value={form.shortEn}
                  onChange={(e) => setForm({ ...form, shortEn: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Short Description (中文)
                </label>
                <textarea
                  rows={2}
                  value={form.shortZh}
                  onChange={(e) => setForm({ ...form, shortZh: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Full Description (English)
                </label>
                <textarea
                  rows={3}
                  value={form.fullEn}
                  onChange={(e) => setForm({ ...form, fullEn: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Full Description (中文)
                </label>
                <textarea
                  rows={3}
                  value={form.fullZh}
                  onChange={(e) => setForm({ ...form, fullZh: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Highlights EN (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsEn}
                  onChange={(e) => setForm({ ...form, highlightsEn: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Highlights 中文 (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsZh}
                  onChange={(e) => setForm({ ...form, highlightsZh: e.target.value })}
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy-900">Order</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy-900">Icon Name</label>
                  <input
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 sm:col-span-2">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-navy-900">
                  <input
                    type="checkbox"
                    checked={form.isCore}
                    onChange={(e) => setForm({ ...form, isCore: e.target.checked })}
                  />
                  Show in Homepage Core Grid
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-navy-900">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  Active / Published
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
                {saving ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminServicesPage;
