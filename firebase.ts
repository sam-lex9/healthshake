'use client';

import { useState } from 'react';
import { deleteUser, setUserField, useUsers } from '@/lib/data';
import { Avatar, EmptyState, PageHeader, Spinner } from '@/components/ui';
import FirestoreError from '@/components/FirestoreError';

export default function UsersPage() {
  const { users, loading, error } = useUsers();
  const [search, setSearch] = useState('');

  const filtered = users.filter((u) =>
    `${u.name} ${u.phone} ${u.city}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader title="Users" subtitle={`${users.length} registered`} />
      <div className="space-y-4 p-8">
        {error && <FirestoreError message={error} />}

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, city…"
          className="h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-brand"
        />

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <EmptyState title="No users found" hint="Users appear here when people sign in to the app, or seed demo data from Settings." />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-3">User</th>
                  <th className="px-3 py-3">City</th>
                  <th className="px-3 py-3">Role</th>
                  <th className="px-3 py-3">Rating</th>
                  <th className="px-3 py-3">Verified</th>
                  <th className="px-3 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((u) => (
                  <tr key={u.id} className={u.blocked ? 'bg-red-50/40' : ''}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={u.name} size={36} />
                        <div>
                          <div className="font-semibold text-slate-800">
                            {u.name}
                            {u.blocked && <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-600">BLOCKED</span>}
                          </div>
                          <div className="text-xs text-slate-400">{u.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-slate-600">{u.city}</td>
                    <td className="px-3 py-3">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium capitalize text-slate-600">
                        {u.role ?? 'user'}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-amber-500">★ {u.rating ?? '—'}</td>
                    <td className="px-3 py-3">
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setUserField(u.id, { phoneVerified: !u.phoneVerified })}
                          className={`rounded-md px-2 py-0.5 text-xs font-medium transition ${u.phoneVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                          title="Toggle phone verification"
                        >
                          Phone
                        </button>
                        <button
                          onClick={() => setUserField(u.id, { emailVerified: !u.emailVerified })}
                          className={`rounded-md px-2 py-0.5 text-xs font-medium transition ${u.emailVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                          title="Toggle email verification"
                        >
                          Email
                        </button>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setUserField(u.id, { blocked: !u.blocked })}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${u.blocked ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}`}
                        >
                          {u.blocked ? 'Unblock' : 'Block'}
                        </button>
                        <button
                          onClick={() => { if (confirm(`Delete ${u.name}?`)) deleteUser(u.id); }}
                          className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete user"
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
