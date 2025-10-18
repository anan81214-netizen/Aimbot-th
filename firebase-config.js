// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQZoQb2HwOXOynWYW_i3fDCck0dPRfrmY",
  authDomain: "aimbot-th.firebaseapp.com",
  databaseURL: "https://aimbot-th-default-rtdb.firebaseio.com",
  projectId: "aimbot-th",
  storageBucket: "aimbot-th.firebasestorage.app",
  messagingSenderId: "986248262785",
  appId: "1:986248262785:web:16fe80589df7813b230980",
  measurementId: "G-HN0C954NH7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };