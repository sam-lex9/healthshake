'use client';

import { useState } from 'react';
import { clearFlag, deleteRequest, hidePost, restorePost, useRequests } from '@/lib/data';
import { Avatar, EmptyState, PageHeader, Spinner, timeAgo, CategoryChip } from '@/components/ui';
import FirestoreError from '@/components/FirestoreError';

type Filter = 'pending' | 'hidden' | 'all';

export default function FlaggedPage() {
  const { requests, loading, error } = useRequests();
  const [filter, setFilter] = useState<Filter>('pending');

  const flagged = requests.filter((r) => {
    if (filter === 'pending') return (r.flagCount ?? 0) > 0 && !r.hidden;
    if (filter === 'hidden') return r.hidden === true;
    return (r.flagCount ?? 0) > 0 || r.hidden === true;
  });

  const pendingCount = requests.filter((r) => (r.flagCount ?? 0) > 0 && !r.hidden).length;
  const hiddenCount = requests.filter((r) => r.hidden === true).length;

  return (
    <>
      <PageHeader
        title="Flagged Posts"
        subtitle="Review community reports and take action"
      />
      <div className="space-y-6 p-8">
        {error && <FirestoreError message={error} />}

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Pending review', count: pendingCount, color: 'bg-orange-50 border-orange-200 text-orange-700' },
            { label: 'Hidden by admin', count: hiddenCount, color: 'bg-red-50 border-red-200 text-red-700' },
            { label: 'Total flagged', count: requests.filter(r => (r.flagCount ?? 0) > 0).length, color: 'bg-slate-50 border-slate-200 text-slate-700' },
          ].map((c) => (
            <div key={c.label} className={`rounded-2xl border p-5 ${c.color}`}>
              <div className="text-3xl font-extrabold">{c.count}</div>
              <div className="mt-1 text-sm font-semibold">{c.label}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
          {(['pending', 'hidden', 'all'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                filter === f
                  ? 'bg-brand text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f === 'pending' ? 'Pending review' : f === 'hidden' ? 'Hidden' : 'All flagged'}
            </button>
          ))}
        </div>

        {loading ? (
          <Spinner />
        ) : flagged.length === 0 ? (
          <EmptyState
            title={filter === 'pending' ? 'No pending reports' : filter === 'hidden' ? 'No hidden posts' : 'No flagged posts'}
            hint="Community posts that get flagged by users will appear here."
          />
        ) : (
          <div className="space-y-4">
            {flagged.map((r) => (
              <div
                key={r.id}
                className={`rounded-2xl border bg-white p-5 ${r.hidden ? 'border-red-200 bg-red-50/40' : 'border-orange-200'}`}
              >
                <div className="flex items-start gap-4">
                  <Avatar name={r.ownerName} size={42} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-800 text-base">{r.title}</span>
                      <CategoryChip category={r.category} />
                      {r.hidden && (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-600">
                          Hidden
                        </span>
                      )}
                      {(r.flagCount ?? 0) > 0 && !r.hidden && (
                        <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-600">
                          {r.flagCount} report{r.flagCount !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-sm text-slate-500">
                      by {r.ownerName} · {r.city} · {timeAgo(r.createdAt)}
                    </div>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2">{r.description}</p>
                  </div>
                </div>

                {/* Action bar */}
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {!r.hidden ? (
                    <button
                      onClick={() => hidePost(r.id)}
                      className="flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" /></svg>
                      Hide post
                    </button>
                  ) : (
                    <button
                      onClick={() => restorePost(r.id)}
                      className="flex items-center gap-1.5 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                      Restore post
                    </button>
                  )}
                  <button
                    onClick={() => clearFlag(r.id)}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>
                    Clear flags (acceptable)
                  </button>
                  <button
                    onClick={() => { if (confirm(`Permanently delete "${r.title}"?`)) deleteRequest(r.id); }}
                    className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></svg>
                    Delete permanently
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
