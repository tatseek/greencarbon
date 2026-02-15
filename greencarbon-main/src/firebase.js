import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB835D2T5l9U6uDHHA_c0kLLiNLiaL5LIw",
  authDomain: "greencarbon-b9e37.firebaseapp.com",
  projectId: "greencarbon-b9e37",
   appId: "1:318097186900:web:6534721d98bb23d90ccdc1",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
