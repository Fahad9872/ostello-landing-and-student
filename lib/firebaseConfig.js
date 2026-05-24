import { initializeApp } from "firebase/app";
import { getAnalytics, logEvent } from "firebase/analytics"; // Added logEvent for convenience
import { getDatabase, ref, set, onValue, push } from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
const db = getDatabase(app);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
// Note: Analytics only runs in the browser, not during Next.js SSR.

export { db, ref, set, push, onValue, analytics, logEvent };
