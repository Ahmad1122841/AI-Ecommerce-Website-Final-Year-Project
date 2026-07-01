// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBnoMyxPBc4qXSLcckNDFmM2zj22K1YVaY",
  authDomain: "ecomshop-18a28.firebaseapp.com",
  projectId: "ecomshop-18a28",
  storageBucket: "ecomshop-18a28.firebasestorage.app",
  messagingSenderId: "671843178953",
  appId: "1:671843178953:web:b6fd3568e1e500bc3df018"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();