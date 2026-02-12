import { initializeApp, getApps, getApp } from "firebase/app";
import type { FirebaseApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  setDoc,
  addDoc,
  deleteDoc,
  Firestore,
} from "firebase/firestore";
import type { FirestoreError } from "firebase/firestore";
import { getAnalytics, Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDUoSUPwSg2rLLwYHXjUMePVTys5syzwBU",
  authDomain: "aziz-db67f.firebaseapp.com",
  projectId: "aziz-db67f",
  messagingSenderId: "834708296557",
  appId: "1:834708296557:web:c1d619cf5ce72f6900c064",
  measurementId: "G-F4V5X95TCJ",
};

export const isConfigured = true;

/* App initialization */
const app: FirebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

console.log("✅ Firebase App Initialized (Auth Disabled)");

/* Services initialization */
const db: Firestore = getFirestore(app);

let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  try {
    analytics = getAnalytics(app);
  } catch (e) {
    console.warn("Analytics not supported");
  }
}

export {
  app,
  db,
  analytics,
  collection,
  doc,
  onSnapshot,
  setDoc,
  addDoc,
  deleteDoc,
};

export type { FirestoreError };

export default app;