// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 👇 เอาโค้ดของคุณมาวางทับตรงนี้
const firebaseConfig = {
  apiKey: "AIzaSyDXKe0FMcurNuvErvUQQn1jptM6a_lZoXs",
  authDomain: "my-react-shop-b3a75.firebaseapp.com",
  projectId: "my-react-shop-b3a75",
  storageBucket: "my-react-shop-b3a75.firebasestorage.app",
  messagingSenderId: "165255050883",
  appId: "1:165255050883:web:2ca9487fbd794a012dcdb6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);