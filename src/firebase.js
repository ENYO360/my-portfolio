// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCgoSN8rCGBUYwwYUorANXHbxeDN1LwfmI",
  authDomain: "moses-shaibu-portfolio.firebaseapp.com",
  projectId: "moses-shaibu-portfolio",
  storageBucket: "moses-shaibu-portfolio.firebasestorage.app",
  messagingSenderId: "652443777006",
  appId: "1:652443777006:web:44835a843f3da6c8c0c0ff",
  measurementId: "G-TXKPPLGYRE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);