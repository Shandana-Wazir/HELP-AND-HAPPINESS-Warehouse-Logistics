import { useCallback, useEffect, useState } from 'react';
import { Eye, Search, Trash2, X } from 'lucide-react';
import api from '../../api/client';

const STATUS_BADGES = {
  new: 'bg-brand-100 text-brand-700',
  in_review: 'bg-amber-100 text-amber-800',
  quoted: 'bg-emerald-100 text-emerald-800',
  closed: 'bg-slate-200 text-slate-700',
};

const AdminInquiriesPage = () => {
  const [inquiries, setInquiries] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, in_review: 0, quoted: 0 });
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState('new');
  const [saving, setSaving] = useState(false);

  const fetchInquiries = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set('status', statusFilter);
      if (searchTerm.trim()) params.set('search', searchTerm.trim());

      const { data } = await api.get(`/inquiries?${params.toString()}`);
      setInquiries(data?.data || []);
      if (data?.stats) setStats(data.stats);
    } catch (err) {
      console.error('Failed to fetch inquiries:', err);
    }
  }, [statusFilter, searchTerm]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const openDetail = (inq) => {
    setSelected(inq);
    setStatusDraft(inq.status);
    setNotesDraft(inq.adminNotes || '');
  };

  const handleSaveUpdate = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const { data } = await api.patch(`/inquiries/${selected._id}`, {
        status: statusDraft,
        adminNotes: notesDraft,
      });
      setSelected(data.data);
      await fetchInquiries();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update inquiry');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry permanently?')) return;
    try {
      await api.delete(`/inquiries/${id}`);
      if (selected?._id === id) setSelected(null);
      await fetchInquiries();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete inquiry');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900">Customer Inquiries</h2>
          <p className="text-sm text-slate-600">
            Total: <strong>{stats.total}</strong> · New: <strong>{stats.new}</strong> · In Review:{' '}
            <strong>{stats.in_review}</strong> · Quoted: <strong>{stats.quoted}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, company, email..."
              className="input-field pl-9 py-2 text-xs"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-auto py-2 text-xs"
          >
            <option value="">All Statuses</option>
            <option value="new">New</option>
            <option value="in_review">In Review</option>
            <option value="quoted">Quoted</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-light text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Service &amp; Cargo</th>
                <th className="px-5 py-3.5">Volume / Dest.</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Submitted</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    No matching inquiries found.
                  </td>
                </tr>
              ) : (
                inquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-surface-light/60">
                    <td className="px-5 py-4">
                      <p className="font-bold text-navy-900">{inq.name}</p>
                      <p className="text-xs text-slate-600">{inq.company}</p>
                      <p className="text-xs text-slate-400">{inq.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-navy-900">{inq.serviceType}</p>
                      <p className="text-xs text-slate-500">{inq.cargoType}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs font-medium text-navy-800">{inq.volume}</p>
                      <p className="text-xs text-slate-500">{inq.destination}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase ${
                          STATUS_BADGES[inq.status] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500">
                      {new Date(inq.createdAt).toLocaleString()}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openDetail(inq)}
                          className="rounded-lg border border-slate-200 p-2 text-navy-700 hover:bg-slate-100"
                          aria-label="View inquiry details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(inq._id)}
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-elevated sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-navy-900">{selected.company}</h3>
                <p className="text-xs text-slate-500">
                  Submitted {new Date(selected.createdAt).toLocaleString()} · Email Notified:{' '}
                  {selected.emailNotified ? 'Yes' : 'No'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Name</span>
                <p className="font-semibold text-navy-900">{selected.name}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Country</span>
                <p className="font-semibold text-navy-900">{selected.country}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Email</span>
                <p className="text-navy-900">{selected.email}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">WhatsApp</span>
                <p className="text-navy-900">{selected.whatsapp}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Service Type</span>
                <p className="text-navy-900">{selected.serviceType}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Cargo Type</span>
                <p className="text-navy-900">{selected.cargoType}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Volume</span>
                <p className="text-navy-900">{selected.volume}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Storage Duration</span>
                <p className="text-navy-900">{selected.storageDuration}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs font-bold uppercase text-slate-400">Destination</span>
                <p className="text-navy-900">{selected.destination}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs font-bold uppercase text-slate-400">Requirements</span>
                <p className="mt-1 whitespace-pre-line rounded-xl bg-surface-light p-3 text-slate-700">
                  {selected.requirements}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Update Status
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value)}
                  className="input-field"
                >
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="quoted">Quoted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-navy-900">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  className="input-field"
                  placeholder="Quote sent details, follow-up reminders..."
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="btn-secondary-light py-2.5 text-xs"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleSaveUpdate}
                  disabled={saving}
                  className="btn-primary py-2.5 text-xs"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInquiriesPage;
