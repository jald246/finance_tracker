// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCiKEeH4Y3naAbT6f_nd4K6_Pv3oeekO3c",
  authDomain: "finance-tracker-6628c.firebaseapp.com",
  projectId: "finance-tracker-6628c",
  storageBucket: "finance-tracker-6628c.firebasestorage.app",
  messagingSenderId: "1039715589912",
  appId: "1:1039715589912:web:028abe29281478da03886d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export {app, db, auth}