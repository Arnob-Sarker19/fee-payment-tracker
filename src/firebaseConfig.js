// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDnP0C3rYpNzgoZiZWeQRJ2elOfCfzMGs4",
  authDomain: "fee-status-75ece.firebaseapp.com",
  projectId: "fee-status-75ece",
  storageBucket: "fee-status-75ece.firebasestorage.app",
  messagingSenderId: "20976188953",
  appId: "1:20976188953:web:28f30543d618d410a53488"

};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

export { database, auth };
