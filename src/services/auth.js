import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { Timestamp } from "firebase/firestore";
import {
  createUserProfile,
  getUserProfile,
  updateUserProfile as updateUserProfileInDatabase,
} from "./user-profiles.js";

import { getFileURL, uploadFile } from "./storage.js";
import { extensionFromMIME } from "../helpers/strings.js";
import imageCompression from "browser-image-compression";

import { useCartStore } from "@/stores/cartStore";

export const AUTH_ERROR_MESSAGES = {
  "auth/invalid-email": "El email no parece tener un formato válido.",
  "auth/internal-error":
    "Error en los campos del formulario. Asegurate de completar email y password.",
  "auth/wrong-password": "Credenciales incorrectas.",
};

const auth = getAuth();
const DEFAULT_AVATAR_URL = "/default-avatar.svg";

// Datos del usuario (cacheados)
let userData = {
  id: null,
  email: null,
  displayName: null,
  photoURL: null,
  isAdmin: false,
  subscriptionId: null,
  subscriptionTitle: null,
  subscriptionSince: null,
};


if (localStorage.getItem("user")) {
  const stored = JSON.parse(localStorage.getItem("user"));
  userData = {
    id: stored.id ?? null,
    email: stored.email ?? null,
    displayName: stored.displayName ?? null,
    photoURL: stored.photoURL ?? DEFAULT_AVATAR_URL,
    isAdmin:
      stored.isAdmin ??
      stored.admin ??
      false,
    subscriptionId: stored.subscriptionId ?? null,
    subscriptionTitle: stored.subscriptionTitle ?? null,
    subscriptionSince: stored.subscriptionSince ?? null,
  };
}

//cambio de estado de autenticación
onAuthStateChanged(auth, async (user) => {
  const cart = useCartStore();
  cart.clearCart();                 
  localStorage.removeItem("cart");  

  if (user) {    

    const profile = await getUserProfile(user.uid);

    userData = {
      id: user.uid,
      email: user.email,
      displayName: profile?.displayName,
      photoURL: profile?.photoURL ?? user.photoURL ?? DEFAULT_AVATAR_URL,
      isAdmin:
        !!(profile && (profile.admin === true || profile.isAdmin === true)),
      subscriptionId: profile?.subscriptionId ?? null,
      subscriptionTitle: profile?.subscriptionTitle ?? null,
      subscriptionSince: profile?.subscriptionSince ?? null,
    };

    localStorage.setItem("user", JSON.stringify(userData));
  } else {    

    userData = {
      id: null,
      email: null,
      displayName: null,
      photoURL: DEFAULT_AVATAR_URL,
      isAdmin: false,
      subscriptionId: null,
      subscriptionTitle: null,
      subscriptionSince: null,
    };

    localStorage.removeItem("user");
  }

  notifyAll();
});


export function login({ email, password }) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function logout() {
  const cart = useCartStore();

  cart.clearCart();                 
  localStorage.removeItem("cart");  

  return signOut(auth);
}

export async function register({ email, password }) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  
  console.log("REGISTRO:", user);
  
  return createUserProfile(user.uid, {
    email,
    displayName: user.displayName ?? email.split("@")[0],
    photoURL: DEFAULT_AVATAR_URL,
  });
}

export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();
  const { user } = await signInWithPopup(auth, provider);

  const existing = await getUserProfile(user.uid);
  if (!existing) {
    await createUserProfile(user.uid, {
      email: user.email,
      displayName: user.displayName ?? null,
      photoURL: user.photoURL ?? DEFAULT_AVATAR_URL,
    });
  }

  return user;
}


export async function updateUserProfile({ displayName, photo = null }) {
  const profileData = { displayName };

  if (photo) {
    try {
      const compressedFile = await imageCompression(photo, {
        maxSizeMB: 1,
        maxWidthOrHeight: 512,
        useWebWorker: true,
      });

      const photoPath = `images/profiles/${userData.id}.${extensionFromMIME(
        compressedFile.type
      )}`;

      await uploadFile(photoPath, compressedFile);
      profileData.photoURL = await getFileURL(photoPath);
    } catch (err) {
      console.error("[auth.updateUserProfile] Error subiendo imagen:", err);
      profileData.photoURL = userData.photoURL ?? DEFAULT_AVATAR_URL;
    }
  }

  await Promise.all([
    updateProfile(auth.currentUser, profileData),
    updateUserProfileInDatabase(userData.id, profileData),
  ]);

  userData = { ...userData, ...profileData };
  localStorage.setItem("user", JSON.stringify(userData));
  notifyAll();
}

// Confirmar suscripción
export async function confirmSubscription(plan) {
  if (!auth.currentUser) return;

  const subscriptionData = {
    subscriptionId: plan.id,
    subscriptionTitle: plan.title,
    subscriptionSince: Timestamp.now(),
  };

  await updateUserProfileInDatabase(auth.currentUser.uid, subscriptionData);

  const profile = await getUserProfile(auth.currentUser.uid);

  userData = {
    ...userData,
    ...subscriptionData,
    isAdmin:
      !!(profile && (profile.admin === true || profile.isAdmin === true)),
  };

  localStorage.setItem("user", JSON.stringify(userData));
  notifyAll();
}

// Observadores de cambios en la autenticación
let observers = [];

export function subscribeToAuthChanges(callback) {
  observers.push(callback);
  notify(callback);
  return () => {
    observers = observers.filter((cb) => cb !== callback);
  };
}

function notify(cb) {
  cb({ ...userData });
}

function notifyAll() {
  observers.forEach((cb) => notify(cb));
}
