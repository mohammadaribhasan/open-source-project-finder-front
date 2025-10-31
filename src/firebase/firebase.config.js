// firebase.config.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDwYkVtD8V1Qi22Vh2xGACVJW1EfIl9On0",
  authDomain: "open-source-projectfinder.firebaseapp.com",
  projectId: "open-source-projectfinder",
  storageBucket: "open-source-projectfinder.appspot.com",
  messagingSenderId: "378799512797",
  appId: "1:378799512797:web:12f1a51ccad1e84dd1cf34",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export { signInWithPopup };
