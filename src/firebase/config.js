import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCO3h_4NSSQUgGUmP-ySmEShljAD0r1eQ8",
  authDomain: "freshflora-2d4a1.firebaseapp.com",
  projectId: "freshflora-2d4a1",
  storageBucket: "freshflora-2d4a1.firebasestorage.app",
  messagingSenderId: "168923562844",
  appId: "1:168923562844:web:36b089cc6547a0f65fb799"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);