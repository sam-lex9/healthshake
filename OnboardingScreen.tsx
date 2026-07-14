import { Person, HelpRequest, User } from '../types';

export const CURRENT_USER: User = {
  id: 'me',
  name: 'Amit Kumar',
  phone: '+91 98765 43210',
  city: 'Bhubaneswar',
  rating: 4.7,
  reviews: 23,
  phoneVerified: true,
  emailVerified: true,
};

export const HELPERS: Person[] = [
  { id: 'h1', name: 'Rakesh Kumar', rating: 4.8, reviews: 56, verified: true },
  { id: 'h2', name: 'Subhasis Das', rating: 4.6, reviews: 31, verified: true },
  { id: 'h3', name: 'Priyanka S.', rating: 4.9, reviews: 74, verified: true },
];

const now = Date.now();
const mins = (m: number) => now - m * 60 * 1000;

export const SEED_REQUESTS: HelpRequest[] = [
  {
    id: 'r1',
    title: 'Need medicine for my mother',
    description:
      'Need to buy medicine from Apollo pharmacy, Rasulgarh and deliver to my mother. I will share the medicine list in chat.',
    category: 'Medicine',
    city: 'Bhubaneswar',
    area: 'Rasulgarh',
    budget: 200,
    urgency: 'Urgent',
    ownerId: 'me',
    ownerName: 'Amit Kumar',
    status: 'Open',
    createdAt: mins(30),
    acceptedHelperIds: [],
    offers: [
      {
        id: 'o1',
        requestId: 'r1',
        helper: HELPERS[0],
        message: 'I can help you. I am near Apollo pharmacy.',
        price: 200,
        createdAt: mins(2),
      },
      {
        id: 'o2',
        requestId: 'r1',
        helper: HELPERS[1],
        message: 'I can buy and deliver.',
        price: 220,
        createdAt: mins(5),
      },
      {
        id: 'o3',
        requestId: 'r1',
        helper: HELPERS[2],
        message: 'I stay nearby. I can help.',
        price: 180,
        createdAt: mins(8),
      },
    ],
    messages: [],
  },
  {
    id: 'r2',
    title: 'Grocery for my grandparents',
    description:
      'Need someone to buy groceries and deliver to Patia. List will be shared.',
    category: 'Grocery',
    city: 'Bhubaneswar',
    area: 'Patia',
    budget: 150,
    urgency: 'Normal',
    ownerId: 'me',
    ownerName: 'Amit Kumar',
    status: 'Open',
    createdAt: mins(60),
    acceptedHelperIds: [],
    offers: [],
    messages: [],
  },
  {
    id: 'r3',
    title: 'Need help at the hospital',
    description:
      'Need someone to take my father to hospital for checkup at Khandagiri.',
    category: 'Elderly Care',
    city: 'Bhubaneswar',
    area: 'Khandagiri',
    budget: 300,
    urgency: 'Urgent',
    ownerId: 'u2',
    ownerName: 'Sunita R.',
    status: 'Open',
    createdAt: mins(120),
    acceptedHelperIds: [],
    offers: [],
    messages: [],
  },
  {
    id: 'r4',
    title: 'Pick up documents from office',
    description:
      'Collect printed documents from a print shop in Saheed Nagar and drop at my home.',
    category: 'Documents',
    city: 'Bhubaneswar',
    area: 'Saheed Nagar',
    budget: 120,
    urgency: 'Normal',
    ownerId: 'u3',
    ownerName: 'Manoj P.',
    status: 'Open',
    createdAt: mins(180),
    acceptedHelperIds: [],
    offers: [],
    messages: [],
  },
];
