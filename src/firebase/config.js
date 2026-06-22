// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// මෙන්න මේ පේළිය අනිවාර්යයෙන්ම එකතු කරන්න:
import { getFirestore } from "firebase/firestore"; 

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCO3h_4NSSQUgGUmP-ySmEShljAD0r1eQ8",
  authDomain: "freshflora-2d4a1.firebaseapp.com",
  projectId: "freshflora-2d4a1",
  storageBucket: "freshflora-2d4a1.firebasestorage.app",
  messagingSenderId: "168923562844",
  appId: "1:168923562844:web:36b089cc6547a0f65fb799"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// දැන් මේක වැඩ කරයි:
export const db = getFirestore(app);

export const auth = getAuth(app);