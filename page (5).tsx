'use client';

import Link from 'next/link';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useRequests, useUsers } from '@/lib/data';
import { CATEGORIES, STATUSES } from '@/lib/types';
import {
  Avatar,
  PageHeader,
  Spinner,
  StatusBadge,
  timeAgo,
} from '@/components/ui';
import FirestoreError from '@/components/FirestoreError';

const STATUS_COLORS = ['#14a37c', '#3b82f6', '#f59e0b', '#94a3b8'];

function StatCard({
  label,
  value,
  accent,
  icon,
}: {
  label: string;
  value: string | number;
  accent?: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <div
          className="grid h-9 w-9 place-items-center rounded-lg"
          style={{ background: (accent ?? '#14a37c') + '1a', color: accent ?? '#14a37c' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={icon} />
          </svg>
        </div>
      </div>
      <div className="mt-3 text-3xl font-bold text-slate-900">{value}</div>
    </div>
  );
}

export default function DashboardPage() {
  const { requests, loading, error } = useRequests();
  const { users } = useUsers();

  if (loading) return <><PageHeader title="Dashboard" /><Spinner /></>;

  const open = requests.filter((r) => r.status === 'Open').length;
  const completed = requests.filter((r) => r.status === 'Completed').length;
  const offers = requests.reduce((s, r) => s + r.offers.length, 0);
  const rated = requests.filter((r) => r.rating);
  const avgRating = rated.length
    ? (rated.reduce((s, r) => s + (r.rating || 0), 0) / rated.length).toFixed(1)
    : '—';

  const byCategory = CATEGORIES.map((c) => ({
    name: c,
    value: requests.filter((r) => r.category === c).length,
  }));
  const byStatus = STATUSES.map((s) => ({
    name: s,
    value: requests.filter((r) => r.status === s).length,
  })).filter((d) => d.value > 0);

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Platform overview & live activity" />
      <div className="space-y-6 p-8">
        {error && <FirestoreError message={error} />}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard label="Users" value={users.length} accent="#3b82f6" icon="M16 14a4 4 0 10-8 0M12 7a3 3 0 100 6 3 3 0 000-6zM4 20c0-3 3.5-5 8-5s8 2 8 5" />
          <StatCard label="Requests" value={requests.length} icon="M4 6h16M4 12h16M4 18h10" />
          <StatCard label="Open" value={open} accent="#10b981" icon="M12 8v8M8 12h8" />
          <StatCard label="Completed" value={completed} accent="#64748b" icon="M20 6L9 17l-5-5" />
          <StatCard label="Offers" value={offers} accent="#f59e0b" icon="M5 13l4 4L19 7" />
          <StatCard label="Avg Rating" value={avgRating} accent="#eab308" icon="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <h3 className="mb-4 font-semibold text-slate-900">Requests by Category</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byCategory}>
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
                <Bar dataKey="value" fill="#14a37c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="mb-4 font-semibold text-slate-900">By Status</h3>
            {byStatus.length ? (
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                    {byStatus.map((_, i) => (
                      <Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="py-16 text-center text-sm text-slate-400">No data yet</p>
            )}
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {byStatus.map((d, i) => (
                <span key={d.name} className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLORS[i % STATUS_COLORS.length] }} />
                  {d.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h3 className="font-semibold text-slate-900">Recent Requests</h3>
            <Link href="/requests" className="text-sm font-medium text-brand hover:underline">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {requests.slice(0, 6).map((r) => (
              <Link
                key={r.id}
                href={`/requests/${r.id}`}
                className="flex items-center gap-3 px-6 py-3 transition hover:bg-slate-50"
              >
                <Avatar name={r.ownerName} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-slate-800">{r.title}</div>
                  <div className="text-xs text-slate-400">
                    {r.ownerName} · {r.area ? r.area + ', ' : ''}{r.city} · {timeAgo(r.createdAt)}
                  </div>
                </div>
                <span className="hidden text-sm font-semibold text-slate-700 sm:block">
                  {r.budget != null ? `₹${r.budget}` : '—'}
                </span>
                <StatusBadge status={r.status} />
              </Link>
            ))}
            {requests.length === 0 && (
              <p className="px-6 py-10 text-center text-sm text-slate-400">
                No requests yet. Seed demo data from Settings.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
