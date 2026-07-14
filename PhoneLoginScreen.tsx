import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Category,
  HelpRequest,
  Message,
  Offer,
  RequestStatus,
  Urgency,
  User,
  normalizeStatus,
} from '../types';
import { HELPERS } from './seed';
import {
  subscribeRequests,
  upsertUser,
  writeRequest,
  deleteMessage as fbDeleteMessage,
  markMessagesSeen,
  uploadMedia,
} from '../firebase/data';
import {
  authErrorMessage,
  ensureUserDoc,
  loginUser,
  logoutUser,
  observeAuth,
  registerUser,
} from '../firebase/auth';
import { sendPushToUser } from '../firebase/push';
import { ToastData } from '../components/NotificationBanner';

interface NewRequestInput {
  title: string;
  description: string;
  category: Category;
  city: string;
  area?: string;
  budget?: number;
  urgency: Urgency;
  capacity?: number;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AppContextValue {
  ready: boolean;
  user: User | null;
  profileComplete: boolean;
  missingProfileFields: string[];
  requests: HelpRequest[];
  toast: ToastData | null;
  dismissToast: () => void;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  createRequest: (input: NewRequestInput) => HelpRequest;
  getRequest: (id: string) => HelpRequest | undefined;
  acceptOffer: (requestId: string, offerId: string) => void;
  respond: (requestId: string, message: string, price?: number) => void;
  reportPost: (requestId: string, reason: string) => void;
  sendMessage: (requestId: string, msg: Omit<Message, 'id' | 'createdAt'>) => void;
  deleteMessage: (requestId: string, messageId: string) => void;
  markSeen: (requestId: string, messageIds: string[]) => void;
  sendImageMessage: (requestId: string, toId: string, imageUri: string) => Promise<void>;
  sendFileMessage: (requestId: string, toId: string, fileUri: string, fileName: string) => Promise<void>;
  shareContact: (requestId: string, toId: string) => void;
  updateStatus: (requestId: string, status: RequestStatus) => void;
  rateRequest: (requestId: string, rating: number, review?: string) => void;
  myRequests: HelpRequest[];
  myHelps: HelpRequest[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const uid = () => Math.random().toString(36).slice(2, 10);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [dataReady, setDataReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [toast, setToast] = useState<ToastData | null>(null);
  const userRef = useRef<User | null>(null);
  const prevRequestsRef = useRef<HelpRequest[]>([]);
  userRef.current = user;

  const showToast = (data: ToastData) => setToast(data);

  useEffect(() => {
    const unsub = observeAuth(async (fb) => {
      if (fb) {
        try {
          setUser(await ensureUserDoc(fb));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = subscribeRequests(
      (rs) => {
        const prev = prevRequestsRef.current;
        const me = userRef.current;

        if (me && prev.length > 0) {
          for (const r of rs) {
            const prevR = prev.find((p) => p.id === r.id);
            if (!prevR) continue;

            if (r.ownerId === me.id) {
              const newOffer = r.offers.find(
                (o) => !prevR.offers.some((po) => po.id === o.id)
              );
              if (newOffer) {
                showToast({
                  icon: 'hand-right',
                  title: 'New response',
                  body: `${newOffer.helper.name} responded to "${r.title}"`,
                });
              }
              const newMsg = r.messages.find(
                (m) => !prevR.messages.some((pm) => pm.id === m.id) && m.to === me.id
              );
              if (newMsg && !newOffer) {
                showToast({
                  icon: 'chatbubble',
                  title: 'New message',
                  body: `Someone messaged you about "${r.title}"`,
                });
              }
            } else {
              const myOffer = r.offers.find((o) => o.helper.id === me.id);
              if (myOffer) {
                const newMsg = r.messages.find(
                  (m) =>
                    !prevR.messages.some((pm) => pm.id === m.id) && m.to === me.id
                );
                if (newMsg) {
                  showToast({
                    icon: 'chatbubble',
                    title: 'New message',
                    body: `${r.ownerName} replied on "${r.title}"`,
                  });
                }
              }
            }
          }
        }

        prevRequestsRef.current = rs;
        setRequests(rs);
        setDataReady(true);
      },
      (e) => {
        console.warn('[HelpBridge] Firestore error:', e);
        setDataReady(true);
      }
    );
    return unsub;
  }, []);

  useEffect(() => {
    if (user) upsertUser(user).catch(() => {});
  }, [user]);

  const ready = authReady && dataReady;

  const commit = (updated: HelpRequest) => {
    setRequests((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    writeRequest(updated).catch(() => {});
  };

  const login = async (email: string, password: string): Promise<AuthResult> => {
    try {
      await loginUser(email, password);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: authErrorMessage(e?.code ?? '') };
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<AuthResult> => {
    try {
      await registerUser(name, email, password);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: authErrorMessage(e?.code ?? '') };
    }
  };

  const logout = () => {
    logoutUser().catch(() => {});
  };

  const updateUser = (patch: Partial<User>) =>
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));

  const createRequest = (input: NewRequestInput): HelpRequest => {
    const me = userRef.current;
    const req: HelpRequest = {
      id: uid(),
      ...input,
      ownerId: me?.id ?? 'unknown',
      ownerName: me?.name ?? 'You',
      status: 'Active',
      createdAt: Date.now(),
      capacity: input.capacity ?? 1,
      acceptedHelperIds: [],
      offers: [],
      messages: [],
    };
    setRequests((prev) => [req, ...prev]);
    writeRequest(req).catch(() => {});
    return req;
  };

  const getRequest = (id: string) => requests.find((r) => r.id === id);

  const acceptOffer = (requestId: string, offerId: string) => {
    const r = requests.find((x) => x.id === requestId);
    const offer = r?.offers.find((o) => o.id === offerId);
    if (!r || !offer) return;
    const capacity = r.capacity ?? 1;
    const accepted = r.acceptedHelperIds ?? [];
    if (accepted.includes(offer.helper.id)) return;
    const newAccepted = [...accepted, offer.helper.id];
    const newStatus = newAccepted.length >= capacity ? 'Ongoing' : r.status;
    commit({
      ...r,
      acceptedHelperIds: newAccepted,
      acceptedHelperId: newAccepted[0],
      status: newStatus,
    });
    sendPushToUser(
      offer.helper.id,
      'You were accepted!',
      `${r.ownerName} accepted your response on "${r.title}"`
    );
  };

  const respond = (requestId: string, message: string, price?: number) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r || !me || me.id === r.ownerId) return;

    const existing = r.offers.find((o) => o.helper.id === me.id);
    const offers = existing
      ? r.offers.map((o) =>
          o.helper.id === me.id ? { ...o, message, price } : o
        )
      : [
          {
            id: uid(),
            requestId,
            helper: {
              id: me.id,
              name: me.name,
              rating: me.rating ?? 0,
              reviews: me.reviews ?? 0,
              verified: me.phoneVerified ?? false,
            },
            message,
            price,
            createdAt: Date.now(),
          } as Offer,
          ...r.offers,
        ];

    const intro = (price != null ? `My price: ₹${price}. ` : '') + message;
    const msg: Message = {
      id: uid(),
      senderId: me.id,
      to: r.ownerId,
      type: 'text',
      text: intro,
      createdAt: Date.now(),
    };
    commit({ ...r, offers, messages: [...r.messages, msg] });

    sendPushToUser(
      r.ownerId,
      'New response on your post',
      `${me.name} responded to "${r.title}"`
    );
  };

  const sendMessage = (
    requestId: string,
    msg: Omit<Message, 'id' | 'createdAt'>
  ) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r) return;
    const full: Message = { ...msg, id: uid(), createdAt: Date.now(), type: msg.type ?? 'text' };
    commit({ ...r, messages: [...r.messages, full] });

    if (msg.to && me) {
      sendPushToUser(msg.to, `Message from ${me.name}`, msg.text ?? '📎 Attachment');
    }
  };

  const deleteMessage = (requestId: string, messageId: string) => {
    const r = requests.find((x) => x.id === requestId);
    if (!r) return;
    const messages = r.messages.map((m) =>
      m.id === messageId
        ? { ...m, deleted: true, text: undefined, imageUrl: undefined, fileUrl: undefined }
        : m
    );
    commit({ ...r, messages });
    fbDeleteMessage(requestId, messageId).catch(() => {});
  };

  const markSeen = (requestId: string, messageIds: string[]) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r || !me || messageIds.length === 0) return;
    const messages = r.messages.map((m) => {
      if (!messageIds.includes(m.id)) return m;
      const seenBy = Array.from(new Set([...(m.seenBy ?? []), me.id]));
      return { ...m, seenBy };
    });
    commit({ ...r, messages });
    markMessagesSeen(requestId, messageIds, me.id).catch(() => {});
  };

  const sendImageMessage = async (requestId: string, toId: string, imageUri: string) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r || !me) return;
    const imageUrl = await uploadMedia(me.id, imageUri, 'image');
    const full: Message = {
      id: uid(),
      senderId: me.id,
      to: toId,
      type: 'image',
      imageUrl,
      createdAt: Date.now(),
    };
    commit({ ...r, messages: [...r.messages, full] });
    sendPushToUser(toId, `Photo from ${me.name}`, '📷 Sent a photo');
  };

  const sendFileMessage = async (requestId: string, toId: string, fileUri: string, fileName: string) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r || !me) return;
    const fileUrl = await uploadMedia(me.id, fileUri, 'file', fileName);
    const full: Message = {
      id: uid(),
      senderId: me.id,
      to: toId,
      type: 'file',
      fileUrl,
      fileName,
      createdAt: Date.now(),
    };
    commit({ ...r, messages: [...r.messages, full] });
    sendPushToUser(toId, `File from ${me.name}`, `📎 ${fileName}`);
  };

  const shareContact = (requestId: string, toId: string) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r || !me) return;
    const full: Message = {
      id: uid(),
      senderId: me.id,
      to: toId,
      type: 'contact',
      text: me.name,
      contactPhone: me.phone,
      createdAt: Date.now(),
    };
    commit({ ...r, messages: [...r.messages, full] });
    sendPushToUser(toId, `Contact from ${me.name}`, `📞 Shared their number`);
  };

  const reportPost = (requestId: string, _reason: string) => {
    const me = userRef.current;
    const r = requests.find((x) => x.id === requestId);
    if (!r || !me || r.ownerId === me.id) return;
    const flagCount = (r.flagCount ?? 0) + 1;
    commit({ ...r, flagCount, flagged: flagCount >= 3 });
  };

  const updateStatus = (requestId: string, status: RequestStatus) => {
    const r = requests.find((x) => x.id === requestId);
    if (!r) return;
    commit({ ...r, status: normalizeStatus(status) });
  };

  const rateRequest = (requestId: string, rating: number, review?: string) => {
    const r = requests.find((x) => x.id === requestId);
    if (!r) return;
    commit({ ...r, rating, review, status: 'Done' });
  };

  const missingProfileFields = useMemo(() => {
    if (!user) return ['name', 'phone number', 'city'];
    const missing: string[] = [];
    if (!user.name || user.name.trim().length < 2) missing.push('name');
    if (!user.phone || user.phone.replace(/\D/g, '').length < 6) missing.push('phone number');
    if (!user.city || user.city.trim().length < 2) missing.push('city');
    return missing;
  }, [user]);
  const profileComplete = missingProfileFields.length === 0;

  const myId = user?.id;
  const myRequests = useMemo(
    () => (myId ? requests.filter((r) => r.ownerId === myId) : []),
    [requests, myId]
  );
  const myHelps = useMemo(
    () =>
      myId
        ? requests.filter((r) => r.offers.some((o) => o.helper.id === myId))
        : [],
    [requests, myId]
  );

  const value: AppContextValue = {
    ready,
    user,
    profileComplete,
    missingProfileFields,
    requests,
    toast,
    dismissToast: () => setToast(null),
    login,
    register,
    logout,
    updateUser,
    createRequest,
    getRequest,
    acceptOffer,
    respond,
    reportPost,
    sendMessage,
    deleteMessage,
    markSeen,
    sendImageMessage,
    sendFileMessage,
    shareContact,
    updateStatus,
    rateRequest,
    myRequests,
    myHelps,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export { HELPERS };
