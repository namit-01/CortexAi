// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "aiiii-81ec0.firebaseapp.com",
  projectId: "aiiii-81ec0",
  storageBucket: "aiiii-81ec0.firebasestorage.app",
  messagingSenderId: "384521516292",
  appId: "1:384521516292:web:db8f42645024d9f3680c51",
  measurementId: "G-36KS15LM9R",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
