import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB-eH4ehfLqsquKZ2qf52QTa0RHJY6lQYw",
  authDomain: "ajpalace-757813.firebaseapp.com",
  databaseURL: "https://ajpalace-757813-default-rtdb.firebaseio.com",
  projectId: "ajpalace-757813",
  storageBucket: "ajpalace-757813.firebasestorage.app",
  messagingSenderId: "861112912498",
  appId: "1:861112912498:web:bbe9cc51c40b6c110f90eb",
  measurementId: "G-F0E54F53GW"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };