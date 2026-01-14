
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updatePassword,
  signOut,

  onAuthStateChanged,

  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";


import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js"; // realtime db

import {
  getFirestore,
  doc,
  setDoc, serverTimestamp,
  getDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  onSnapshot,

  deleteDoc,
  where,
  or,
  and,

  addDoc 
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

  // Import the functions you need from the SDKs you need
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
   export const firebaseConfig = {
    apiKey: "AIzaSyBa4LoAsHoLCI2nuTlBiPNQVapFhZ_xEe8",
    authDomain: "final-hackaton-2e9fc.firebaseapp.com",
    projectId: "final-hackaton-2e9fc",
    storageBucket: "final-hackaton-2e9fc.firebasestorage.app",
    messagingSenderId: "958734858472",
    appId: "1:958734858472:web:1d10e92267076c68c0f15d"
  };

  // Initialize Firebase


const app = initializeApp(firebaseConfig);
const auth = getAuth();
const database = getDatabase(app); // realtime db
const db = getFirestore(app);


export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updatePassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,


  ref,
  set,
  database,

  db,
  doc,
  setDoc,
  serverTimestamp,
  getDoc,
  updateDoc,
  collection,
  getDocs,

  query,
  onSnapshot,

  deleteDoc,
  where,
   or,
   and,
   addDoc
}