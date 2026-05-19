import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLhF-bfvj0F1-SCS53UJ-SWJsRsmS07gQ",
  authDomain: "welcome2-ad05a.firebaseapp.com",
  projectId: "welcome2-ad05a",
  storageBucket: "welcome2-ad05a.firebasestorage.app",
  messagingSenderId: "359085203054",
  appId: "1:359085203054:web:ae9587720f72a832b6107f",
  measurementId: "G-P93H0XJ7P8"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

window.saveData = async function () {

  const name = document.getElementById("name").value;

  const password = document.getElementById("password").value;

  try {

    await addDoc(collection(db, "users"), {

      name: name,

      password: password

    });

    alert("Data Stored Successfully!");

  } catch (error) {

    alert("Error: " + error);

  }

}