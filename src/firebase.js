// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB_t6JmSdEXlwz7SzA2RDoQq90pkPwU4rI",
  authDomain: "todo-app-8fb61.firebaseapp.com",
  projectId: "todo-app-8fb61",
  storageBucket: "todo-app-8fb61.firebasestorage.app",
  messagingSenderId: "155949623880",
  appId: "1:155949623880:web:41b97e557c34b4ed89867d",
  measurementId: "G-CV1L16PKS5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
