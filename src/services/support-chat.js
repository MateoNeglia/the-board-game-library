import {
  collection,
  addDoc,
  doc,
  setDoc,
  updateDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firestore";

const THREADS_COLLECTION = "support_threads";


export async function getOrCreateThreadForUser(userId, userName) {
  const q = query(
    collection(db, THREADS_COLLECTION),
    where("userId", "==", userId),
    where("status", "==", "open"),
    limit(1)
  );

  const snap = await getDocs(q);
  if (!snap.empty) {
    const docRef = snap.docs[0];
    return { id: docRef.id, ...docRef.data() };
  }

  const ref = await addDoc(collection(db, THREADS_COLLECTION), {
    userId,
    userName,
    status: "open",
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
    last_message: null,
  });
  
  return { id: ref.id, userId, userName, status: "open" };
}


export async function listSupportThreads() {
  const col = collection(db, THREADS_COLLECTION);
  const snap = await getDocs(col);
  const threads = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  
  threads.sort((a, b) => {
    const aTime = a.updated_at?.seconds || 0;
    const bTime = b.updated_at?.seconds || 0;
    return bTime - aTime;
  });
  
  return threads;
}


export function subscribeToSupportThreads(callback) {
  const col = collection(db, THREADS_COLLECTION);
  return onSnapshot(col, (snapshot) => {
    const threads = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    threads.sort((a, b) => {
      const aTime = a.updated_at?.seconds || 0;
      const bTime = b.updated_at?.seconds || 0;
      return bTime - aTime;
    });
    callback(threads);
  });
}


export function subscribeToThreadMessages(threadId, callback) {
  const messagesCol = collection(doc(db, THREADS_COLLECTION, threadId), "messages");
  const q = query(messagesCol, orderBy("created_at", "asc"));
  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
}


export async function sendThreadMessage(threadId, { senderId, senderName, text }) {
  const messagesCol = collection(doc(db, THREADS_COLLECTION, threadId), "messages");
  await addDoc(messagesCol, {
    text,
    name: senderName,
    userId: senderId,
    created_at: serverTimestamp(),
  });
  await updateDoc(doc(db, THREADS_COLLECTION, threadId), {
    updated_at: serverTimestamp(),
    last_message: text,
  });
}


export async function closeThread(threadId) {
  await updateDoc(doc(db, THREADS_COLLECTION, threadId), {
    status: "closed",
    updated_at: serverTimestamp(),
  });
}