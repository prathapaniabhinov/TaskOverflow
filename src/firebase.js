import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    OAuthProvider,
    signInWithPopup,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
} from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCXaF7Lz4wHoq6ualTIp8bTRaHJN3Idi3U",
    authDomain: "easy-task-d53a5.firebaseapp.com",
    projectId: "easy-task-d53a5",
    storageBucket: "easy-task-d53a5.firebasestorage.app",
    messagingSenderId: "545870917461",
    appId: "1:545870917461:web:efcb48468df87fe5ffc9dc",
    measurementId: "G-7Z7BB2BB0F"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");
export const appleProvider = new OAuthProvider("apple.com");

export { signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut };
