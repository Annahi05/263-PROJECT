
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { initializeApp,getApps, } from "firebase/app";


// const firebaseConfig = process.env.NODE_ENV === 'production' ? {
const firebaseConfig = {
  apiKey: "AIzaSyBWRws_B5lzMhTf-EW6pk8NIKnIrNW4KuI",
  authDomain: "study-quest-5d01e.firebaseapp.com",
  projectId: "study-quest-5d01e",
  storageBucket: "study-quest-5d01e.firebasestorage.app",
  messagingSenderId: "89879256408",
  appId: "1:89879256408:web:770d8b1b0edc3b51e0592d",
  measurementId: "G-HRY3BCNYTH"
};
// // Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export const auth = getAuth(app);
export const storage = getStorage(app);
export const database = getFirestore(app);
export { analytics };

export default app;