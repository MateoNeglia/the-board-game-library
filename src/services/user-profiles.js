import {
  getFirestore,
  getDoc,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  collection,
  documentId,
  query,
  where,
  deleteDoc,
} from "firebase/firestore";

import { DEFAULT_AVATAR_URL } from "./auth.js";

const db = getFirestore();

// Cachés.
const refsCache = {};
const profilesCache = {};


function getUserProfileRef(id) {
  if (!refsCache[id]) {
    refsCache[id] = doc(db, "users", id);
  }

  return refsCache[id];
}


export async function getAllUserProfiles() {
  const docsSnap = await getDocs(collection(db, "users"));

  if (docsSnap.empty) return [];

  return docsSnap.docs.map((item) => {
    return {
      id: item.id,
      ...item.data(),
    };
  });
}


export async function getAllUserProfilesByIds(ids) {

  const q = query(collection(db, "users"), where(documentId(), "in", ids));
  const snap = await getDocs(q);

  const users = {};
  snap.forEach((item) => {
    users[item.id] = {
      id: item.id,
      ...item.data(),
    };
  }); 

  return users;
}


export async function createUserProfile(arg1, arg2) {
  let uid;
  let data;

  ///registro
  if (typeof arg1 === "string") {
    uid = arg1;
    data = arg2;
  }

  //admin
  else if (typeof arg1 === "object") {
    data = arg1;
    uid = crypto.randomUUID();
  }

  if (!data) throw new Error("Invalid createUserProfile call");

  const { email, displayName, photoURL, role } = data;

  const colRef = collection(db, "users");
  const docRef = doc(colRef, uid);

  await setDoc(docRef, {
    email,
    displayName: displayName ?? null,
    photoURL: photoURL ?? null,
    role: role ?? "user",
    createdAt: new Date(),
  });

  return uid;
}




export function updateUserProfile(id, props) {
  const data = {};
  
  for (const key in props) {
    if (props[key] !== undefined && props[key] !== null) {
      if (key === 'photoURL' && typeof props[key] !== 'string') {
        data[key] = null; 
      } else {
        data[key] = props[key];
      }
    }
  }

  return updateDoc(getUserProfileRef(id), data);
}

export function deleteUserProfile(id) {
  return deleteDoc(getUserProfileRef(id));
}


export async function getUserProfile(id) {
  //esperar el cache
  let userData = fetchUserProfile(id); 

  if (profilesCache[id]) {
    userData = profilesCache[id];
  }

  return userData;
}


async function fetchUserProfile(id) {
  const userSnap = await getDoc(getUserProfileRef(id));

  if (!userSnap.exists()) return null;

  const userData = {
    id,
    ...userSnap.data(),
  };

  if (typeof userData.photoURL !== 'string') {
    userData.photoURL = DEFAULT_AVATAR_URL;
  }

  profilesCache[id] = userData;

  return userData;
}

export async function checkEmailExists(email, excludeUserId = null) {
  const db = getFirestore();
  const q = query(collection(db, "users"), where("email", "==", email));
  const snap = await getDocs(q);

  if (snap.empty) return false;

  
  const doc = snap.docs[0];
  if (excludeUserId && doc.id === excludeUserId) {
    return false; 
  }

  return true;
}