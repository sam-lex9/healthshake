// Seeds the live Firestore (gpsrunningblr) with real demo data.
// Run: node scripts/seed-firestore.mjs
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  writeBatch,
  getDocs,
  collection,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAFBv_5AiC1iKjiTbze7leuE00V3NEDSvs',
  authDomain: 'gpsrunningblr.firebaseapp.com',
  projectId: 'gpsrunningblr',
  storageBucket: 'gpsrunningblr.firebasestorage.app',
  messagingSenderId: '784309492181',
  appId: '1:784309492181:web:a6b077c478ea0b833b055c',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const now = Date.now();
const m = (mins) => now - mins * 60000;

const helpers = [
  { id: 'h1', name: 'Rakesh Kumar', rating: 4.8, reviews: 56, verified: true },
  { id: 'h2', name: 'Subhasis Das', rating: 4.6, reviews: 31, verified: true },
  { id: 'h3', name: 'Priyanka S.', rating: 4.9, reviews: 74, verified: true },
];

const users = [
  { id: 'me', name: 'Amit Kumar', phone: '+91 98765 43210', city: 'Bhubaneswar', rating: 4.7, reviews: 23, phoneVerified: true, emailVerified: true, role: 'user' },
  { id: 'h1', name: 'Rakesh Kumar', phone: '+91 90000 11111', city: 'Bhubaneswar', rating: 4.8, reviews: 56, phoneVerified: true, emailVerified: false, role: 'helper' },
  { id: 'h2', name: 'Subhasis Das', phone: '+91 90000 22222', city: 'Bhubaneswar', rating: 4.6, reviews: 31, phoneVerified: true, emailVerified: false, role: 'helper' },
  { id: 'h3', name: 'Priyanka S.', phone: '+91 90000 33333', city: 'Cuttack', rating: 4.9, reviews: 74, phoneVerified: true, emailVerified: true, role: 'helper' },
  { id: 'u2', name: 'Sunita R.', phone: '+91 90000 44444', city: 'Bhubaneswar', rating: 4.3, reviews: 9, phoneVerified: false, emailVerified: false, role: 'user' },
];

const requests = [
  {
    id: 'r1', title: 'Need medicine for my mother',
    description: 'Need to buy medicine from Apollo pharmacy, Rasulgarh and deliver to my mother. I will share the medicine list in chat.',
    category: 'Medicine', city: 'Bhubaneswar', area: 'Rasulgarh', budget: 200, urgency: 'Urgent',
    ownerId: 'me', ownerName: 'Amit Kumar', status: 'Open', createdAt: m(30),
    offers: [
      { id: 'o1', requestId: 'r1', helper: helpers[0], message: 'I can help you. I am near Apollo pharmacy.', price: 200, createdAt: m(2) },
      { id: 'o2', requestId: 'r1', helper: helpers[1], message: 'I can buy and deliver.', price: 220, createdAt: m(5) },
      { id: 'o3', requestId: 'r1', helper: helpers[2], message: 'I stay nearby. I can help.', price: 180, createdAt: m(8) },
    ],
    messages: [
      { id: 'm1', senderId: 'h1', text: 'Hello, can you help with this request?', createdAt: m(7) },
      { id: 'm2', senderId: 'me', text: 'Yes, please share the list.', createdAt: m(6) },
    ],
  },
  {
    id: 'r2', title: 'Grocery for my grandparents',
    description: 'Need someone to buy groceries and deliver to Patia. List will be shared.',
    category: 'Grocery', city: 'Bhubaneswar', area: 'Patia', budget: 150, urgency: 'Normal',
    ownerId: 'me', ownerName: 'Amit Kumar', status: 'Accepted', createdAt: m(60), acceptedHelperId: 'h2',
    offers: [{ id: 'o4', requestId: 'r2', helper: helpers[1], message: 'On it.', price: 150, createdAt: m(40) }],
    messages: [],
  },
  {
    id: 'r3', title: 'Need help at the hospital',
    description: 'Need someone to take my father to hospital for checkup at Khandagiri.',
    category: 'Elderly Care', city: 'Bhubaneswar', area: 'Khandagiri', budget: 300, urgency: 'Urgent',
    ownerId: 'u2', ownerName: 'Sunita R.', status: 'Completed', createdAt: m(600), acceptedHelperId: 'h3',
    rating: 5, review: 'Very kind and punctual.',
    offers: [{ id: 'o5', requestId: 'r3', helper: helpers[2], message: 'I can accompany him.', price: 300, createdAt: m(560) }],
    messages: [],
  },
  {
    id: 'r4', title: 'Pick up documents from office',
    description: 'Collect printed documents from a print shop in Saheed Nagar and drop at my home.',
    category: 'Documents', city: 'Bhubaneswar', area: 'Saheed Nagar', budget: 120, urgency: 'Normal',
    ownerId: 'u2', ownerName: 'Sunita R.', status: 'Open', createdAt: m(180),
    offers: [], messages: [],
  },
];

async function main() {
  const existing = await getDocs(collection(db, 'requests'));
  console.log(`Existing requests before seed: ${existing.size}`);
  const batch = writeBatch(db);
  users.forEach((u) => batch.set(doc(db, 'users', u.id), u));
  requests.forEach((r) => batch.set(doc(db, 'requests', r.id), r));
  await batch.commit();
  console.log(`Seeded ${users.length} users and ${requests.length} requests to Firestore (gpsrunningblr).`);
  process.exit(0);
}

main().catch((e) => {
  console.error('Seed failed:', e.message);
  process.exit(1);
});
