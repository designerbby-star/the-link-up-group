
/* ==================================
   THE LINK UP GROUP
   FIREBASE CONNECTION
================================== */

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDInl040xSaamvlFvU1vnJ7rzxoXEqNy_4",
  authDomain: "the-link-up-group.firebaseapp.com",
  databaseURL: "https://the-link-up-group-default-rtdb.firebaseio.com",
  projectId: "the-link-up-group",
  storageBucket: "the-link-up-group.firebasestorage.app",
  messagingSenderId: "264368749069",
  appId: "1:264368749069:web:86071d826ab1a30d463344",
  measurementId: "G-BWM7D9LXXG"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();

// Connection status
console.log("THE LINK UP GROUP APP");
console.log("Firebase initialized successfully.");
console.log("Project:", firebase.app().options.projectId);

// Navigation system
document.addEventListener("DOMContentLoaded", () => {

  const menuLinks = document.querySelectorAll(".menu a");

  menuLinks.forEach(link => {

    link.addEventListener("click", event => {

      event.preventDefault();

      menuLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

      console.log("Menu:", link.textContent.trim());

    });

  });

});

// Firebase Authentication Listener
auth.onAuthStateChanged(user => {

  if (user) {
    console.log("Logged in:", user.uid);
  } else {
    console.log("No user currently logged in.");
  }

});
