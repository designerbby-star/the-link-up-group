
/* ======================================
   THE LINK UP GROUP
   FIREBASE AUTHENTICATION SYSTEM
====================================== */

// FIREBASE CONFIGURATION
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

// INITIALIZE FIREBASE
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

let currentMember = null;

// ======================================
// SCREEN NAVIGATION
// ======================================

function showScreen(screen) {
  document.getElementById("loginScreen").style.display =
    screen === "login" ? "flex" : "none";

  document.getElementById("registerScreen").style.display =
    screen === "register" ? "flex" : "none";

  document.getElementById("mainApp").style.display =
    screen === "dashboard" ? "block" : "none";
}

document.addEventListener("DOMContentLoaded", () => {

  document.getElementById("showRegister")
    .addEventListener("click", event => {
      event.preventDefault();
      showScreen("register");
    });

  document.getElementById("showLogin")
    .addEventListener("click", event => {
      event.preventDefault();
      showScreen("login");
    });

  // ====================================
  // LOGIN USING MEMBER ID
  // ====================================

  document.getElementById("loginForm")
    .addEventListener("submit", async event => {

      event.preventDefault();

      const memberID = document
        .getElementById("memberID")
        .value.trim();

      const password = document
        .getElementById("loginPassword")
        .value;

      try {

        const button = event.target.querySelector("button");
        button.disabled = true;
        button.textContent = "PLEASE WAIT...";

        // Find member by admin-issued Member ID
        const result = await db.collection("members")
          .where("memberID", "==", memberID)
          .limit(1)
          .get();

        if (result.empty) {
          throw new Error(
            "Member ID haijapatikana. Hakikisha umepewa ID na kiongozi."
          );
        }

        const memberDoc = result.docs[0];
        const member = memberDoc.data();

        // Check membership status
        if (
          !member.status ||
          member.status.toLowerCase() !== "active"
        ) {
          throw new Error(
            "Akaunti yako bado haijaidhinishwa au haipo ACTIVE."
          );
        }

        if (!member.email) {
          throw new Error(
            "Email haipo kwenye taarifa za akaunti yako."
          );
        }

        // Firebase authentication
        await auth.signInWithEmailAndPassword(
          member.email,
          password
        );

        currentMember = {
          ...member,
          documentID: memberDoc.id
        };

      } catch (error) {

        alert(error.message);

      } finally {

        const button = event.target.querySelector("button");
        button.disabled = false;
        button.textContent = "LOGIN →";

      }

    });


  // ====================================
  // NEW MEMBER REGISTRATION
  // ====================================

  document.getElementById("registerForm")
    .addEventListener("submit", async event => {

      event.preventDefault();

      const fullName = document
        .getElementById("regName").value.trim();

      const phone = document
        .getElementById("regPhone").value.trim();

      const email = document
        .getElementById("regEmail").value.trim();

      const gender = document
        .getElementById("regGender").value;

      const password = document
        .getElementById("regPassword").value;

      if (password.length < 6) {
        alert("Password lazima iwe na herufi au namba zisizopungua 6.");
        return;
      }

      let newUser = null;

      try {

        const button = event.target.querySelector("button");
        button.disabled = true;
        button.textContent = "SUBMITTING...";

        // Create Firebase account
        const credential =
          await auth.createUserWithEmailAndPassword(
            email,
            password
          );

        newUser = credential.user;

        await newUser.updateProfile({
          displayName: fullName
        });

        // Save application as pending
        await db.collection("membershipApplications")
          .doc(newUser.uid)
          .set({

            uid: newUser.uid,
            fullName: fullName,
            phone: phone,
            email: email,
            gender: gender,

            status: "pending",

            createdAt:
              firebase.firestore.FieldValue.serverTimestamp()

          });

        // Sign out until approved by leadership
        await auth.signOut();

        alert(
          "Maombi yako yamepokelewa kikamilifu. " +
          "Subiri kiongozi akague na kukupa Member ID."
        );

        event.target.reset();
        showScreen("login");

      } catch (error) {

        alert("Usajili umeshindikana: " + error.message);

      } finally {

        const button = event.target.querySelector("button");
        button.disabled = false;
        button.textContent = "SUBMIT REGISTRATION →";

      }

    });


  // ====================================
  // PROFILE BUTTON / LOGOUT
  // ====================================

  document.getElementById("profileButton")
    .addEventListener("click", async () => {

      const logout = confirm(
        "Unataka kutoka kwenye akaunti yako?"
      );

      if (logout) {
        await auth.signOut();
        currentMember = null;
        showScreen("login");
      }

    });

});


// ======================================
// AUTHENTICATION STATE
// ======================================

auth.onAuthStateChanged(async user => {

  if (!user) {
    currentMember = null;
    showScreen("login");
    return;
  }

  try {

    let memberDoc = await db.collection("members")
      .doc(user.uid)
      .get();

    // Support records whose document ID is not the UID
    if (!memberDoc.exists) {

      const result = await db.collection("members")
        .where("uid", "==", user.uid)
        .limit(1)
        .get();

      if (!result.empty) {
        memberDoc = result.docs[0];
      }

    }

    if (!memberDoc.exists) {
      await auth.signOut();

      alert(
        "Akaunti haijaunganishwa na Member ID. " +
        "Tafadhali wasiliana na kiongozi."
      );

      return;
    }

    const member = memberDoc.data();

    if (
      !member.status ||
      member.status.toLowerCase() !== "active"
    ) {
      await auth.signOut();

      alert("Akaunti yako haijaidhinishwa.");

      return;
    }

    currentMember = {
      ...member,
      documentID: memberDoc.id
    };

    // Display member name
    document.getElementById("welcomeName")
      .textContent = member.fullName || user.displayName || "Member";

    // Open dashboard
    showScreen("dashboard");

    console.log("LUG MEMBER AUTHENTICATED");

  } catch (error) {

    console.error("Authentication error:", error);

    alert("Imeshindikana kupata taarifa za akaunti.");

    await auth.signOut();

  }

});

console.log("THE LINK UP GROUP");
console.log("Firebase initialized successfully.");

/* =================================
   LUG DEVICE DETECTION SYSTEM
================================= */

function detectDevice() {

  const width = window.innerWidth;

  let device = "desktop";

  if (width < 600) {
    device = "mobile";
  } else if (width < 1024) {
    device = "tablet";
  }

  document.documentElement.setAttribute(
    "data-device",
    device
  );

  document.documentElement.setAttribute(
    "data-screen-width",
    width
  );

  console.log("LUG DEVICE:", device);
  console.log("SCREEN WIDTH:", width);
}

// Detect device on startup
detectDevice();

// Detect changes when screen is resized
window.addEventListener("resize", detectDevice);

// Detect orientation changes
window.addEventListener("orientationchange", detectDevice);
