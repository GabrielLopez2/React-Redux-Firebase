import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkK5f8ExNhcfcgfBZHxL6nT3-1nWMDwl0",
  authDomain: "proyecto-2007e.firebaseapp.com",
  projectId: "proyecto-2007e",
  storageBucket: "proyecto-2007e.firebasestorage.app",
  messagingSenderId: "455731097806",
  appId: "1:455731097806:web:6c88acd1ce90e97324609f",
  measurementId: "G-NNPYJYDYFF"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);
export const signOutGoogle = () => signOut(auth);
