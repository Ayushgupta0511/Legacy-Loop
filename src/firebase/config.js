import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBygWHwNJUYk9Vi0-K6Cuy8qwJbCFevgK0",
  authDomain: "legacy-loop-c74f0.firebaseapp.com",
  projectId: "legacy-loop-c74f0",
  storageBucket: "legacy-loop-c74f0.firebasestorage.app",
  messagingSenderId: "444977284608",
  appId: "1:444977284608:web:224b2967b02ae7c3cd7ae5",
  measurementId: "G-22N98WRQYC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
