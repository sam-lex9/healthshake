# HelpBridge Admin

A Next.js (App Router + TypeScript + Tailwind) admin console for the HelpBridge
platform. It connects to the same Firebase project as the mobile app
(`gpsrunningblr`) and reads/writes **Cloud Firestore** live.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

Sign in with the admin password (default **`helpbridge`**). Override it with
`NEXT_PUBLIC_ADMIN_PASSWORD` in `.env.local`.

## Features

- **Dashboard** — live KPI cards (users, requests, open, completed, offers, avg
  rating), requests-by-category bar chart, status donut, recent activity.
- **Requests** — searchable, filterable table (status / category); inline status
  change and delete; row → detail page with full info, **offers**, and **chat**.
- **Users** — search, toggle phone/email verification, block/unblock, delete.
- **Settings** — seed demo data, view Firebase config, danger-zone bulk delete.

## Enabling Firestore

The dashboard shows a guidance banner until Cloud Firestore is enabled:

1. Firebase console → **gpsrunningblr** → Build → **Firestore Database** → Create.
2. Rules (development only): `allow read, write: if true;`
3. Reload, then **Settings → Seed demo data** to populate sample content.

> For production, lock the Firestore rules down and move admin auth to Firebase
> Authentication (the password gate here is a lightweight dev placeholder).

## Structure

```
app/
  page.tsx                  Dashboard (KPIs + charts)
  requests/page.tsx         Requests table
  requests/[id]/page.tsx    Request detail (offers + chat + moderation)
  users/page.tsx            User management
  settings/page.tsx         Seed / config / danger zone
components/
  AdminShell.tsx            Auth gate + sidebar layout
  Login.tsx  Sidebar.tsx  FirestoreError.tsx  ui.tsx
lib/
  firebase.ts  data.ts (hooks + mutations + seed)  types.ts
```
