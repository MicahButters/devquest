// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBX-tk_7i5H2geJ94xLLe_gbOcF_in1VLM",
  authDomain: "dev-quest-67f9a.firebaseapp.com",
  projectId: "dev-quest-67f9a",
  storageBucket: "dev-quest-67f9a.firebasestorage.app",
  messagingSenderId: "421236857316",
  appId: "1:421236857316:web:1085c0fa311169abe48ff1",
  measurementId: "G-BBXEJHQYBP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);