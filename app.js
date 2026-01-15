import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// عدّل هذه القيم من Firebase Console
const firebaseConfig = {
  apiKey: "API_KEY",
  authDomain: "PROJECT_ID.firebaseapp.com",
  projectId: "PROJECT_ID",
  storageBucket: "PROJECT_ID.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const messagesRef = collection(db, "messages");

window.sendMessage = async () => {
  const input = document.getElementById("msg");
  if (!input.value) return;

  await addDoc(messagesRef, { text: input.value });
  input.value = "";
};

onSnapshot(messagesRef, (snapshot) => {
  const ul = document.getElementById("messages");
  ul.innerHTML = "";

  snapshot.forEach(doc => {
    const li = document.createElement("li");
    li.textContent = doc.data().text;
    ul.appendChild(li);
  });
});
