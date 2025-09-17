// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ✅ Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAbHm8KxIwoZaa_G2YcwaPkeUyKO-l_TFc",
  authDomain: "love-requests.firebaseapp.com",
  projectId: "love-requests",
  storageBucket: "love-requests.appspot.com",
  messagingSenderId: "742766630143",
  appId: "1:742766630143:web:7d93e58ace224a73efa8ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export db so other files can use it
export { db };
console.log("🔥 Firebase loaded:", app.name);

