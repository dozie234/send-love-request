import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

document.getElementById("loveForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;

  try {
    await addDoc(collection(db, "requests"), {
      username: username,
      timestamp: new Date()
    });
    alert("💌 Username saved successfully!");
  } catch (error) {
    console.error("Error adding document: ", error);
  }
});
