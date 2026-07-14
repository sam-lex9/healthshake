'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { deleteRequest, setRequestStatus, useRequests } from '@/lib/data';
import { STATUSES } from '@/lib/types';
import {
  Avatar,
  CategoryChip,
  PageHeader,
  Spinner,
  StatusBadge,
  UrgencyBadge,
  timeAgo,
} from '@/components/ui';

export default function RequestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { requests, loading } = useRequests();
  const request = requests.find((r) => r.id === id);

  if (loading) return <><PageHeader title="Request" /><Spinner /></>;

  if (!request) {
    return (
      <>
        <PageHeader title="Request not found" />
        <div className="p-8">
          <Link href="/requests" className="text-sm font-medium text-brand hover:underline">← Back to requests</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Request Details"
        action={
          <div className="flex items-center gap-2">
            <select
              value={request.status}
              onChange={(e) => setRequestStatus(request.id, e.target.value as never)}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand"
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button
              onClick={() => {
                if (confirm(`Delete "${request.title}"?`)) {
                  deleteRequest(request.id);
                  router.push('/requests');
                }
              }}
              className="h-10 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              Delete
            </button>
          </div>
        }
      />
      <div className="p-8">
        <Link href="/requests" className="mb-4 inline-block text-sm font-medium text-slate-400 hover:text-slate-600">← All requests</Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={request.status} />
                <UrgencyBadge urgency={request.urgency} />
                <CategoryChip category={request.category} />
                <span className="text-xs text-slate-400">Posted {timeAgo(request.createdAt)}</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{request.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{request.description}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Info label="Budget" value={request.budget != null ? `₹${request.budget}` : '—'} />
                <Info label="Location" value={`${request.area ? request.area + ', ' : ''}${request.city}`} />
                <Info label="Owner" value={request.ownerName} />
                <Info label="Request ID" value={request.id} mono />
              </div>
              {request.rating ? (
                <div className="mt-5 rounded-xl bg-amber-50 p-4">
                  <div className="flex items-center gap-1 text-amber-600">
                    {'★'.repeat(request.rating)}<span className="ml-1 text-sm font-semibold">{request.rating}.0</span>
                  </div>
                  {request.review && <p className="mt-1 text-sm text-amber-700">“{request.review}”</p>}
                </div>
              ) : null}
            </div>

            {/* Chat */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 font-semibold text-slate-900">Conversation ({request.messages.length})</h3>
              {request.messages.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-400">No messages yet.</p>
              ) : (
                <div className="space-y-3">
                  {request.messages.map((m) => {
                    const mine = m.senderId === 'me' || m.senderId === request.ownerId;
                    return (
                      <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${mine ? 'bg-brand/10 text-slate-800' : 'bg-slate-100 text-slate-700'}`}>
                          {m.image ? <span className="text-slate-400">📷 Image attachment</span> : m.text}
                          <div className="mt-0.5 text-[10px] text-slate-400">{timeAgo(m.createdAt)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Offers sidebar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="mb-4 font-semibold text-slate-900">Offers ({request.offers.length})</h3>
            {request.offers.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">No offers yet.</p>
            ) : (
              <div className="space-y-4">
                {request.offers.map((o) => {
                  const accepted = o.helper.id === request.acceptedHelperId;
                  return (
                    <div key={o.id} className={`rounded-xl border p-3 ${accepted ? 'border-brand bg-brand/5' : 'border-slate-200'}`}>
                      <div className="flex items-center gap-2.5">
                        <Avatar name={o.helper.name} size={34} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 text-sm font-semibold text-slate-800">
                            {o.helper.name}
                            {o.helper.verified && <span className="text-brand" title="Verified">✓</span>}
                          </div>
                          <div className="text-xs text-amber-500">★ {o.helper.rating}</div>
                        </div>
                        {o.price != null && <span className="text-sm font-bold text-slate-700">₹{o.price}</span>}
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{o.message}</p>
                      {accepted && <div className="mt-2 text-xs font-semibold text-brand">✓ Accepted helper</div>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function Info({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
      <div className={`mt-0.5 text-sm font-semibold text-slate-800 ${mono ? 'font-mono text-xs' : ''}`}>{value}</div>
    </div>
  );
}
