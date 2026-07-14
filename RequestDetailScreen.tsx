import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import { HelpRequest, Message, User, VerificationStatus } from '../types';
import { CURRENT_USER, SEED_REQUESTS } from '../data/seed';

const REQUESTS = 'requests';
const USERS = 'users';

export function subscribeRequests(
  onData: (requests: HelpRequest[]) => void,
  onError: (e: unknown) => void
) {
  return firestore()
    .collection(REQUESTS)
    .orderBy('createdAt', 'desc')
    .onSnapshot(
      (snap) => onData(snap.docs.map((d) => d.data() as HelpRequest)),
      onError
    );
}

export async function writeRequest(request: HelpRequest) {
  await firestore().collection(REQUESTS).doc(request.id).set(request);
}

export async function upsertUser(user: User) {
  await firestore().collection(USERS).doc(user.id).set(user, { merge: true });
}

export async function getUser(uid: string): Promise<User | null> {
  const snap = await firestore().collection(USERS).doc(uid).get();
  return snap.exists() ? (snap.data() as User) : null;
}

export async function getAllUsers(): Promise<User[]> {
  const snap = await firestore().collection(USERS).get();
  return snap.docs.map((d) => d.data() as User);
}

export async function deleteMessage(requestId: string, messageId: string) {
  const ref = firestore().collection(REQUESTS).doc(requestId);
  const snap = await ref.get();
  if (!snap.exists()) return;
  const req = snap.data() as HelpRequest;
  const messages = req.messages.map((m) =>
    m.id === messageId ? { ...m, deleted: true, text: undefined, imageUrl: undefined, fileUrl: undefined } : m
  );
  await ref.update({ messages });
}

export async function markMessagesSeen(requestId: string, messageIds: string[], userId: string) {
  const ref = firestore().collection(REQUESTS).doc(requestId);
  const snap = await ref.get();
  if (!snap.exists()) return;
  const req = snap.data() as HelpRequest;
  const messages = req.messages.map((m) => {
    if (!messageIds.includes(m.id)) return m;
    const seenBy = Array.from(new Set([...(m.seenBy ?? []), userId]));
    return { ...m, seenBy };
  });
  await ref.update({ messages });
}

export async function uploadMedia(
  userId: string,
  uri: string,
  type: 'image' | 'file',
  fileName?: string
): Promise<string> {
  const ext = uri.split('.').pop() ?? (type === 'image' ? 'jpg' : 'pdf');
  const path = `chat/${userId}/${Date.now()}.${ext}`;
  const ref = storage().ref(path);
  await ref.putFile(uri);
  return ref.getDownloadURL();
}

export async function submitVerification(
  userId: string,
  idImageUri: string,
  selfieUri: string
): Promise<void> {
  const idUrl = await uploadMedia(userId, idImageUri, 'image', 'id.jpg');
  const selfieUrl = await uploadMedia(userId, selfieUri, 'image', 'selfie.jpg');
  await firestore().collection(USERS).doc(userId).update({
    verificationStatus: 'pending' as VerificationStatus,
    verificationSubmittedAt: Date.now(),
    verificationIdUrl: idUrl,
    verificationSelfieUrl: selfieUrl,
  });
  // Store in a separate verification_requests collection for admin review
  await firestore().collection('verification_requests').doc(userId).set({
    userId,
    idUrl,
    selfieUrl,
    submittedAt: Date.now(),
    status: 'pending',
  });
}

export async function adminVerifyUser(userId: string): Promise<void> {
  await firestore().collection(USERS).doc(userId).update({
    verificationStatus: 'verified' as VerificationStatus,
    verified: true,
  });
  await firestore().collection('verification_requests').doc(userId).update({ status: 'verified' });
}

export async function adminRejectUser(userId: string, reason: string): Promise<void> {
  await firestore().collection(USERS).doc(userId).update({
    verificationStatus: 'rejected' as VerificationStatus,
    verificationRejectedReason: reason,
  });
  await firestore().collection('verification_requests').doc(userId).update({ status: 'rejected', reason });
}

export async function adminHidePost(requestId: string, hidden: boolean): Promise<void> {
  await firestore().collection(REQUESTS).doc(requestId).update({ hidden });
}

export async function adminBlockUser(userId: string, blocked: boolean): Promise<void> {
  await firestore().collection(USERS).doc(userId).update({ blocked });
}

export function subscribePendingVerifications(
  onData: (reqs: any[]) => void,
  onError: (e: unknown) => void
) {
  return firestore()
    .collection('verification_requests')
    .where('status', '==', 'pending')
    .onSnapshot(
      (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      onError
    );
}

export async function seedIfEmpty(): Promise<HelpRequest[]> {
  const snap = await firestore().collection(REQUESTS).get();
  if (!snap.empty) return snap.docs.map((d) => d.data() as HelpRequest);

  const batch = firestore().batch();
  SEED_REQUESTS.forEach((r) =>
    batch.set(firestore().collection(REQUESTS).doc(r.id), r)
  );
  batch.set(firestore().collection(USERS).doc(CURRENT_USER.id), CURRENT_USER);
  await batch.commit();
  return SEED_REQUESTS;
}
