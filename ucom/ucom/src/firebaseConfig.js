import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB_o6wMtadbfweF1qRXWhFy-_Acbv34Bno",
  authDomain: "ucom-clone-ee1a9.firebaseapp.com",
  databaseURL: "https://ucom-clone-ee1a9-default-rtdb.firebaseio.com",
  projectId: "ucom-clone-ee1a9",
  storageBucket: "ucom-clone-ee1a9.firebasestorage.app",
  messagingSenderId: "336132205280",
  appId: "1:336132205280:web:ce7327b224526c7bf4be85",
  measurementId: "G-Z4YV8LCFZP"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);