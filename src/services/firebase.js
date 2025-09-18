import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDukr_KaokN-TuiHG6Mon10NluJ5idqdAc",
  authDomain: "defect-tracker-system.firebaseapp.com",
  projectId: "defect-tracker-system",
  storageBucket: "defect-tracker-system.firebasestorage.app",
  messagingSenderId: "165040568592",
  appId: "1:165040568592:web:7c6cef15b0c90c6197cd95"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;