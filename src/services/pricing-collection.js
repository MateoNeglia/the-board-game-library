import {
  getFirestore,
  getDoc,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  deleteDoc,
  collection,
  documentId,
  query,
  where,
} from "firebase/firestore";

const db = getFirestore();

export async function getPricingCollection() {
  try {
    const pricingCol = collection(db, "pricing");
    const pricingnapshot = await getDocs(pricingCol);

    const pricingList = pricingnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        created_at: data.created_at,
        description: data.description,
        price: data.price,
        title: data.title,
        billingPeriod: data.billingPeriod,
        features: data.features,
      };
    });

    return pricingList;
  } catch (error) {
    console.error(
      "Error fetching pricing collectiodn: ",
      error.message,
      error.code,
    );
    throw new Error("Failed to fetch pricing collection");
  }
}

export async function getPricingById(id) {
  const ref = doc(db, "pricing", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    id: snap.id,
    created_at: data.created_at,
    description: data.description,
    price: data.price,
    title: data.title,
    billingPeriod: data.billingPeriod,
    features: data.features,
  };
}

export async function createPricing(pricingData) {
  const newDocRef = doc(collection(db, "pricing"));
  await setDoc(newDocRef, { ...pricingData, created_at: new Date() });
  return { id: newDocRef.id, ...pricingData };
}

export async function updatePricing(id, pricingData) {
  const docRef = doc(db, "pricing", id);
  await updateDoc(docRef, pricingData);
  return { id, ...pricingData };
}

export async function deletePricing(id) {
  const docRef = doc(db, "pricing", id);
  await deleteDoc(docRef);
}
