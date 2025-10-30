// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // Added Firestore import

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCxBcJQlarvXzMU-c1Rb5w01qQXQNjdW0M",
  authDomain: "e-clone-4658e.firebaseapp.com",
  projectId: "e-clone-4658e",
  storageBucket: "e-clone-4658e.firebasestorage.app",
  messagingSenderId: "240080841073",
  appId: "1:240080841073:web:489e9ba843b432ce3aaed0",
  measurementId: "G-FXXJH3X2PP",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // Corrected Firestore initialization
