// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgQTM7Tn1rPHNulE4elfAmh5ZlEf0QzxY",
  authDomain: "mypedia-60b59.firebaseapp.com",
  projectId: "mypedia-60b59",
  storageBucket: "mypedia-60b59.appspot.com",
  messagingSenderId: "24893532352",
  appId: "1:24893532352:web:7436c0f9e2d5998a83e525",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth
export const auth = getAuth(app);
export const db = getFirestore(app);