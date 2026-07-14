import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { User } from '../types';

export type FirebaseUser = FirebaseAuthTypes.User;

const DEFAULT_CITY = '';

export async function ensureUserDoc(fb: FirebaseUser): Promise<User> {
  const fallbackName =
    fb.displayName || (fb.email ? fb.email.split('@')[0] : 'New User');
  const ref = firestore().collection('users').doc(fb.uid);
  const snap = await ref.get();
  if (snap.exists()) {
    const data = snap.data() as Partial<User>;
    return {
      id: fb.uid,
      name: data.name || fallbackName,
      email: fb.email ?? data.email,
      phone: data.phone ?? fb.phoneNumber ?? '',
      city: data.city || DEFAULT_CITY,
      rating: data.rating ?? 0,
      reviews: data.reviews ?? 0,
      phoneVerified: data.phoneVerified ?? !!fb.phoneNumber,
      emailVerified: fb.emailVerified,
      role: data.role ?? 'user',
      blocked: data.blocked ?? false,
    };
  }
  const fresh: User = {
    id: fb.uid,
    name: fallbackName,
    email: fb.email ?? undefined,
    phone: fb.phoneNumber || '',
    city: DEFAULT_CITY,
    rating: 0,
    reviews: 0,
    phoneVerified: !!fb.phoneNumber,
    emailVerified: fb.emailVerified,
    role: 'user',
  };
  await ref.set(fresh);
  return fresh;
}

export async function registerUser(name: string, email: string, password: string): Promise<void> {
  const cred = await auth().createUserWithEmailAndPassword(email.trim(), password);
  if (name.trim()) await cred.user.updateProfile({ displayName: name.trim() });
  await firestore().collection('users').doc(cred.user.uid).set({
    id: cred.user.uid,
    name: name.trim() || email.split('@')[0],
    email: email.trim(),
    phone: '',
    city: DEFAULT_CITY,
    rating: 0,
    reviews: 0,
    phoneVerified: false,
    emailVerified: cred.user.emailVerified,
    role: 'user',
  } satisfies User);
}

export async function loginUser(email: string, password: string): Promise<void> {
  await auth().signInWithEmailAndPassword(email.trim(), password);
}

export async function logoutUser(): Promise<void> {
  await auth().signOut();
}

export function observeAuth(cb: (user: FirebaseUser | null) => void) {
  return auth().onAuthStateChanged(cb);
}

export function authErrorMessage(code: string): string {
  switch (code) {
    case 'auth/invalid-email':
      return 'That email address looks invalid.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection.';
    default:
      return 'Something went wrong. Please try again.';
  }
}
