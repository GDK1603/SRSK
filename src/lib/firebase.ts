import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  initializeFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Firestore,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { ORDER_SCHEMA_LIMITS } from '../utils/printSpecs';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createFirestoreClient(): Firestore {
  try {
    return initializeFirestore(
      app,
      {
        experimentalForceLongPolling: true,
        experimentalLongPollingOptions: { timeoutSeconds: 20 },
        ignoreUndefinedProperties: true,
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreClient();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAP_ADMIN_EMAIL = 'dkgolla1603@gmail.com';

export type OrderStatus = 'new' | 'in_review' | 'printing' | 'ready' | 'completed';

export interface StoredPrintOrder {
  id: string;
  reference: string;
  name: string;
  phone: string;
  serviceName: string;
  quantity: string;
  notes: string;
  status: OrderStatus;
  ownerUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export function isStudioAdminUser(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()
  );
}

export async function signInWithGoogleDesk(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutDesk(): Promise<void> {
  await signOut(auth);
}

export interface CreateOrderInput {
  reference: string;
  name: string;
  phone: string;
  serviceName: string;
  quantity: string;
  notes: string;
}

export async function submitPrintOrderToFirestore(
  input: CreateOrderInput
): Promise<{ orderId: string; reference: string; ownerUid: string }> {
  const sanitizedReference = input.reference.trim().slice(0, ORDER_SCHEMA_LIMITS.referenceMax);
  const sanitizedName = input.name.trim().slice(0, ORDER_SCHEMA_LIMITS.nameMax);
  const sanitizedPhone = input.phone.trim().slice(0, 10);
  const sanitizedService = input.serviceName.trim().slice(0, ORDER_SCHEMA_LIMITS.serviceMax);
  const sanitizedQuantity = input.quantity.trim().slice(0, ORDER_SCHEMA_LIMITS.quantityMax);
  const sanitizedNotes = input.notes.trim().slice(0, ORDER_SCHEMA_LIMITS.notesMax);

  const currentUser = auth.currentUser;
  const ownerUid =
    currentUser && currentUser.emailVerified ? currentUser.uid : 'public';

  const randomSuffix = Math.random().toString(36).slice(2, 8);
  const orderId = `${sanitizedReference}-${Date.now().toString(36)}-${randomSuffix}`;
  const docPath = `orders/${orderId}`;

  try {
    await setDoc(doc(db, 'orders', orderId), {
      reference: sanitizedReference,
      name: sanitizedName,
      phone: sanitizedPhone,
      serviceName: sanitizedService,
      quantity: sanitizedQuantity,
      notes: sanitizedNotes,
      status: 'new',
      ownerUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { orderId, reference: sanitizedReference, ownerUid };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function fetchAuthorizedOrders(user: User): Promise<StoredPrintOrder[]> {
  const pathForList = 'orders';
  const admin = isStudioAdminUser(user);
  try {
    const q = admin
      ? query(collection(db, pathForList), orderBy('createdAt', 'desc'), limit(25))
      : query(
          collection(db, pathForList),
          where('ownerUid', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        reference: String(data.reference ?? ''),
        name: String(data.name ?? ''),
        phone: String(data.phone ?? ''),
        serviceName: String(data.serviceName ?? ''),
        quantity: String(data.quantity ?? ''),
        notes: String(data.notes ?? ''),
        status: (data.status as OrderStatus) ?? 'new',
        ownerUid: String(data.ownerUid ?? 'public'),
        createdAt: (data.createdAt as Timestamp | null) ?? null,
        updatedAt: (data.updatedAt as Timestamp | null) ?? null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathForList);
  }
}

export async function updateOrderStatusAsAdmin(
  orderId: string,
  nextStatus: OrderStatus
): Promise<void> {
  const docPath = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}
