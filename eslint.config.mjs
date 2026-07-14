'use client';

import { useState } from 'react';
import { clearCollection, seedDemoData } from '@/lib/data';
import { firebaseConfig } from '@/lib/firebase';
import { PageHeader } from '@/components/ui';

export default function SettingsPage() {
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const run = async (label: string, fn: () => Promise<void>) => {
    setBusy(label);
    setMsg(null);
    try {
      await fn();
      setMsg(`${label} — done ✓`);
    } catch (e) {
      setMsg(`${label} — failed: ${(e as Error).message}`);
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Data tools & project configuration" />
      <div className="max-w-3xl space-y-6 p-8">
        {msg && (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
            {msg}
          </div>
        )}

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">Demo data</h3>
          <p className="mt-1 text-sm text-slate-500">
            Populate Firestore with sample users and requests so the app and dashboard have content.
          </p>
          <button
            onClick={() => run('Seed demo data', seedDemoData)}
            disabled={!!busy}
            className="mt-4 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
          >
            {busy === 'Seed demo data' ? 'Seeding…' : 'Seed demo data'}
          </button>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">Firebase project</h3>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <Row k="Project ID" v={firebaseConfig.projectId} />
            <Row k="Auth domain" v={firebaseConfig.authDomain} />
            <Row k="Storage bucket" v={firebaseConfig.storageBucket} />
            <Row k="App ID" v={firebaseConfig.appId} />
          </dl>
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50/50 p-6">
          <h3 className="font-semibold text-red-700">Danger zone</h3>
          <p className="mt-1 text-sm text-red-600/80">
            Permanently delete all documents in a collection. This cannot be undone.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={() => confirm('Delete ALL requests?') && run('Clear requests', () => clearCollection('requests'))}
              disabled={!!busy}
              className="rounded-xl border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              Clear all requests
            </button>
            <button
              onClick={() => confirm('Delete ALL users?') && run('Clear users', () => clearCollection('users'))}
              disabled={!!busy}
              className="rounded-xl border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              Clear all users
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{k}</dt>
      <dd className="font-mono text-xs text-slate-700">{v}</dd>
    </div>
  );
}
