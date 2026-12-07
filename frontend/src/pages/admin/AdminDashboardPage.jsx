import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Building2, FileText, Inbox, MessageSquareDot, ArrowRight } from 'lucide-react';
import api from '../../api/client';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({
    totalInquiries: 0,
    newInquiries: 0,
    servicesCount: 0,
    caseStudiesCount: 0,
    clientsAuthorized: 0,
    clientsPending: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [inqRes, svcRes, caseRes, clientRes] = await Promise.all([
          api.get('/inquiries'),
          api.get('/services?includeInactive=true'),
          api.get('/case-studies?includeUnpublished=true'),
          api.get('/clients/admin/all'),
        ]);

        const inqStats = inqRes.data?.stats || {};
        const clients = clientRes.data?.data || [];

        setStats({
          totalInquiries: inqStats.total || 0,
          newInquiries: inqStats.new || 0,
          servicesCount: (svcRes.data?.data || []).length,
          caseStudiesCount: (caseRes.data?.data || []).length,
          clientsAuthorized: clients.filter((c) => c.isAuthorized).length,
          clientsPending: clients.filter((c) => !c.isAuthorized).length,
        });

        setRecentInquiries((inqRes.data?.data || []).slice(0, 5));
      } catch (err) {
        console.error('Failed to load admin overview:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const cards = [
    {
      label: 'Total Inquiries',
      value: stats.totalInquiries,
      icon: Inbox,
      accent: 'bg-navy-900 text-white',
      to: '/admin/inquiries',
    },
    {
      label: 'New Inquiries',
      value: stats.newInquiries,
      icon: MessageSquareDot,
      accent: 'bg-brand-500 text-white',
      to: '/admin/inquiries',
    },
    {
      label: 'Active & Draft Services',
      value: stats.servicesCount,
      icon: Briefcase,
      accent: 'bg-brand-50 text-brand-600',
      to: '/admin/services',
    },
    {
      label: 'Case Studies',
      value: stats.caseStudiesCount,
      icon: FileText,
      accent: 'bg-slate-100 text-navy-900',
      to: '/admin/case-studies',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-navy-900">Dashboard Overview</h2>
        <p className="mt-1 text-sm text-slate-600">
          Live operational summary synchronized with MongoDB.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {card.label}
                </span>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-extrabold text-navy-900">
                {loading ? '—' : card.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Partner Authorization Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy-900">Client Logo Governance</h3>
              <p className="text-xs text-slate-600">
                Authorized &amp; Live: <strong>{stats.clientsAuthorized}</strong> · Pending Written
                Authorization: <strong>{stats.clientsPending}</strong>
              </p>
            </div>
          </div>
          <Link to="/admin/clients" className="btn-secondary-light py-2 text-xs">
            Manage Client Logos
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Recent Inquiries Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h3 className="text-base font-bold text-navy-900">Recent Inquiries</h3>
          <Link
            to="/admin/inquiries"
            className="text-xs font-bold text-brand-500 hover:text-brand-600"
          >
            View All →
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No customer inquiries submitted yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-light text-xs font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Service</th>
                  <th className="px-6 py-3">Country</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentInquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-surface-light/60">
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-navy-900">{inq.name}</p>
                      <p className="text-xs text-slate-500">{inq.company}</p>
                    </td>
                    <td className="px-6 py-3.5 text-slate-700">{inq.serviceType}</td>
                    <td className="px-6 py-3.5 text-slate-600">{inq.country}</td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold uppercase text-brand-600">
                        {inq.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-slate-500">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
