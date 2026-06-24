// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics"; // optional

const firebaseConfig = {
  apiKey: "AIzaSyBLP3ugJMNAJ5ZwPOuSLXqta8ujKMyQL8g",
  authDomain: "job-board-reactjs-2a377.firebaseapp.com",
  projectId: "job-board-reactjs-2a377",
  storageBucket: "job-board-reactjs-2a377.firebasestorage.app",
  messagingSenderId: "62514658010",
  appId: "1:62514658010:web:99dcfa780eff3fb00d03e3",
  measurementId: "G-C4Z9RGBZDL",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Optional: only if you really need analytics
// const analytics = getAnalytics(app);

export { db };
