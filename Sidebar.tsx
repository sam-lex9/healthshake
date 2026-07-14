'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteRequest, setRequestStatus, useRequests } from '@/lib/data';
import { CATEGORIES, STATUSES } from '@/lib/types';
import {
  Avatar,
  CategoryChip,
  EmptyState,
  PageHeader,
  Spinner,
  StatusBadge,
  UrgencyBadge,
  timeAgo,
} from '@/components/ui';
import FirestoreError from '@/components/FirestoreError';

export default function RequestsPage() {
  const { requests, loading, error } = useRequests();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');

  const filtered = requests.filter((r) => {
    if (status !== 'All' && r.status !== status) return false;
    if (category !== 'All' && r.category !== category) return false;
    if (search && !(`${r.title} ${r.ownerName} ${r.city}`.toLowerCase().includes(search.toLowerCase())))
      return false;
    return true;
  });

  return (
    <>
      <PageHeader title="Requests" subtitle={`${requests.length} total · ${filtered.length} shown`} />
      <div className="space-y-4 p-8">
        {error && <FirestoreError message={error} />}

        <div className="flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, owner, city…"
            className="h-10 flex-1 min-w-[200px] rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-brand"
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand">
            <option>All</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand">
            <option>All</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <EmptyState title="No requests found" hint="Adjust filters or seed demo data from Settings." />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-3">Request</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Urgency</th>
                  <th className="px-3 py-3">Offers</th>
                  <th className="px-3 py-3">Budget</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr
                    key={r.id}
                    className="cursor-pointer transition hover:bg-slate-50"
                    onClick={() => router.push(`/requests/${r.id}`)}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={r.ownerName} size={34} />
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-slate-800">{r.title}</div>
                          <div className="text-xs text-slate-400">{r.ownerName} · {timeAgo(r.createdAt)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3"><CategoryChip category={r.category} /></td>
                    <td className="px-3 py-3"><UrgencyBadge urgency={r.urgency} /></td>
                    <td className="px-3 py-3 text-slate-600">{r.offers.length}</td>
                    <td className="px-3 py-3 font-semibold text-slate-700">{r.budget != null ? `₹${r.budget}` : '—'}</td>
                    <td className="px-3 py-3"><StatusBadge status={r.status} /></td>
                    <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <select
                          value={r.status}
                          onChange={(e) => setRequestStatus(r.id, e.target.value as never)}
                          className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs outline-none focus:border-brand"
                        >
                          {STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${r.title}"?`)) deleteRequest(r.id);
                          }}
                          className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
