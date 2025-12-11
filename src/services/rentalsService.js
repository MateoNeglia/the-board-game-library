// src/services/rentalsService.js
import { collection, addDoc, doc, getDoc, query, where, getDocs, serverTimestamp, getFirestore } from "firebase/firestore";

const db = getFirestore();

const RENTALS_COLL = 'rentals';


export async function createRental(payload) {
  const collRef = collection(db, RENTALS_COLL);

  const docRef = await addDoc(collRef, {
    userId: payload.userId,
    items: payload.items || [],
    total: payload.total ?? 0,
    status: payload.status || 'pending',
    createdAt: serverTimestamp()
  });

  return { id: docRef.id, ...payload };
}


export async function getUserRentals(userId) {
  const collRef = collection(db, RENTALS_COLL);
  const q = query(collRef, where('userId', '==', userId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}


export async function getActiveRentedGameIds(userId) {
  const collRef = collection(db, RENTALS_COLL);
  const q = query(collRef, where('userId', '==', userId));
  const snap = await getDocs(q);
  const ids = [];
  snap.forEach(docSnap => {
    const data = docSnap.data();
    const status = data.status;
    if (['active', 'pending'].includes(status)) {
      (data.items || []).forEach(it => {
        if (it && it.gameId) ids.push(it.gameId);
      });
    }
  });
  // dedupe
  return [...new Set(ids)];
}
