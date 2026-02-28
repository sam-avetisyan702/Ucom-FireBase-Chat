import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB_o6wMtadbfweF1qRXWhFy-_Acbv34Bno",
  authDomain: "ucom-clone-ee1a9.firebaseapp.com",
  projectId: "ucom-clone-ee1a9",
  storageBucket: "ucom-clone-ee1a9.firebasestorage.app",
  messagingSenderId: "336132205280",
  appId: "1:336132205280:web:e3cc963ed677f104f4be85",
  databaseURL: "https://ucom-clone-ee1a9-default-rtdb.firebaseio.com" 
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const rtdb = getDatabase(app);