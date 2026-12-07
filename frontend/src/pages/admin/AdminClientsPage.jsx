import { useCallback, useEffect, useState } from 'react';
import { Edit2, Plus, ShieldAlert, ShieldCheck, Trash2, X } from 'lucide-react';
import api from '../../api/client';
import { useSiteData } from '../../context/SiteDataContext';

const EMPTY_CLIENT = {
  nameEn: '',
  nameZh: '',
  industryEn: '',
  industryZh: '',
  descriptionEn: '',
  descriptionZh: '',
  logoUrl: '',
  isAuthorized: false,
  authorizationNote: 'Display only after written brand authorization is confirmed.',
  order: 1,
};

const AdminClientsPage = () => {
  const { refreshSiteData } = useSiteData();
  const [clients, setClients] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CLIENT);
  const [saving, setSaving] = useState(false);

  const loadClients = useCallback(async () => {
    try {
      const { data } = await api.get('/clients/admin/all');
      setClients(data?.data || []);
    } catch (err) {
      console.error('Failed to load clients:', err);
    }
  }, []);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_CLIENT);
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditingId(c._id);
    setForm({
      nameEn: c.name?.en || '',
      nameZh: c.name?.zh || '',
      industryEn: c.industry?.en || '',
      industryZh: c.industry?.zh || '',
      descriptionEn: c.description?.en || '',
      descriptionZh: c.description?.zh || '',
      logoUrl: c.logoUrl || '',
      isAuthorized: Boolean(c.isAuthorized),
      authorizationNote: c.authorizationNote || '',
      order: c.order ?? 1,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: { en: form.nameEn.trim(), zh: form.nameZh.trim() },
        industry: { en: form.industryEn.trim(), zh: form.industryZh.trim() },
        description: { en: form.descriptionEn.trim(), zh: form.descriptionZh.trim() },
        logoUrl: form.logoUrl.trim(),
        logoAlt: { en: `${form.nameEn.trim()} logo`, zh: `${form.nameZh.trim()} 标识` },
        isAuthorized: form.isAuthorized,
        authorizationNote: form.authorizationNote.trim(),
        order: Number(form.order || 1),
      };

      if (editingId) {
        await api.put(`/clients/${editingId}`, payload);
      } else {
        await api.post('/clients', payload);
      }

      setModalOpen(false);
      await Promise.all([loadClients(), refreshSiteData()]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save partner');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client record?')) return;
    try {
      await api.delete(`/clients/${id}`);
      await Promise.all([loadClients(), refreshSiteData()]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete client');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900">Manage Client Logos</h2>
          <p className="text-sm text-slate-600">
            Logos are hidden from the public website unless <strong>Authorized for Public Display</strong> is checked.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Client Partner
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {clients.map((client) => (
          <div
            key={client._id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{client.name?.en}</h3>
                  <p className="text-xs text-slate-500">
                    {client.name?.zh} · {client.industry?.en}
                  </p>
                </div>
                {client.isAuthorized ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Authorized &amp; Live
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Hidden (Pending Auth)
                  </span>
                )}
              </div>

              {client.logoUrl && (
                <div className="mt-4 flex h-16 items-center justify-center rounded-xl border border-slate-200 bg-surface-light p-2">
                  <img
                    src={client.logoUrl}
                    alt={client.name?.en}
                    className="max-h-12 max-w-full object-contain"
                  />
                </div>
              )}

              <p className="mt-3 text-xs text-slate-600">{client.authorizationNote}</p>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => openEdit(client)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-700 hover:bg-slate-100"
              >
                <Edit2 className="mr-1 inline h-3.5 w-3.5" />
                Edit / Authorize
              </button>
              <button
                type="button"
                onClick={() => handleDelete(client._id)}
                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="mr-1 inline h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-elevated sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-xl font-extrabold text-navy-900">
                {editingId ? 'Edit Client Partner' : 'Add Client Partner'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy-900">Name (EN) *</label>
                  <input
                    required
                    value={form.nameEn}
                    onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-navy-900">Name (中文) *</label>
                  <input
                    required
                    value={form.nameZh}
                    onChange={(e) => setForm({ ...form, nameZh: e.target.value })}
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
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Authorized Logo Image URL (upload via Images &amp; Uploads first)
                </label>
                <input
                  value={form.logoUrl}
                  onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                  placeholder="https://res.cloudinary.com/..."
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Authorization Reference Note
                </label>
                <input
                  value={form.authorizationNote}
                  onChange={(e) => setForm({ ...form, authorizationNote: e.target.value })}
                  className="input-field"
                />
              </div>

              <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-surface-light p-3 text-xs font-bold text-navy-900">
                <input
                  type="checkbox"
                  checked={form.isAuthorized}
                  onChange={(e) => setForm({ ...form, isAuthorized: e.target.checked })}
                />
                Authorized for Public Display (Confirm written permission from partner before enabling)
              </label>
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
                {saving ? 'Saving...' : 'Save Partner'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminClientsPage;
