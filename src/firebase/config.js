
// firebase/config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Замените на вашу конфигурацию Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD4TB9MRDmRard-a6Kc1CH__u1r-AMO1Xg",
  authDomain: "fir-2f0f4.firebaseapp.com",
  projectId: "fir-2f0f4",
  storageBucket: "fir-2f0f4.firebasestorage.app",
  messagingSenderId: "869120535458",
  appId: "1:869120535458:web:6558d7219f5d90d2d4e0fb",
  measurementId: "G-C39KLSVMX7"
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Инициализация сервисов
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;