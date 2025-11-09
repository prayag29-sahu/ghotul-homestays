// // firebaseauth.js
// import { auth } from "./firebase"; // make sure firebase.js exports auth
// import {
//   GoogleAuthProvider,
//   FacebookAuthProvider,
//   signInWithPopup,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
// } from "firebase/auth";

// // -----------------------
// // 1️⃣ Login with Google
// // -----------------------
// export const loginWithGoogle = async () => {
//   try {
//     const provider = new GoogleAuthProvider();
//     const result = await signInWithPopup(auth, provider);
//     const user = result.user;
//     console.log("Google login success:", user);
//     return user;
//   } catch (error) {
//     console.error("Google login error:", error.message);
//     throw error;
//   }
// };

// // -----------------------
// // 2️⃣ Login / Signup with Email & Password
// // -----------------------
// export const loginWithEmail = async (email, password, isSignup = false) => {
//   try {
//     let user;
//     if (isSignup) {
//       user = await createUserWithEmailAndPassword(auth, email, password);
//       console.log("Email signup success:", user.user);
//     } else {
//       user = await signInWithEmailAndPassword(auth, email, password);
//       console.log("Email login success:", user.user);
//     }
//     return user.user;
//   } catch (error) {
//     console.error("Email auth error:", error.message);
//     throw error;
//   }
// };

// // -----------------------
// // 3️⃣ Login with Facebook
// // -----------------------
// export const handleFacebookLogin = async () => {
//   try {
//     const provider = new FacebookAuthProvider();
//     const result = await signInWithPopup(auth, provider);
//     const user = result.user;
//     console.log("Facebook login success:", user);
//     return user;
//   } catch (error) {
//     console.error("Facebook login error:", error.message);
//     throw error;
//   }
// };



import { auth, db } from "./firebase";
import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

// ✅ Login with Google
export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // 🔸 Save to Firestore if new user
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    await setDoc(userRef, {
      email: user.email,
      username: user.displayName || "Google User",
      provider: "google",
      verified: true,
      createdAt: new Date(),
    });
  }

  return user;
};

// ✅ Email/Password Login or Signup
export const loginWithEmail = async (email, password, isSignup = false) => {
  let userCredential;
  if (isSignup) {
    userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save new user to Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      username: user.email.split("@")[0],
      provider: "email",
      verified: false,
      createdAt: new Date(),
    });

    return user;
  } else {
    userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  }
};


// ✅ Login with Facebook
// export const handleFacebookLogin = async () => {
//   const provider = new FacebookAuthProvider();
//   const result = await signInWithPopup(auth, provider);
//   const user = result.user;

//   const userRef = doc(db, "users", user.uid);
//   const snap = await getDoc(userRef);
//   if (!snap.exists()) {
//     await setDoc(userRef, {
//       email: user.email,
//       user: user.displayName || "Facebook User",
//       provider: "facebook",
//       verified: true,
//       createdAt: new Date(),
//     });
//   }

//   return user;
// };
// firebaseAuth.ts
// import { getAuth, signInWithPopup, FacebookAuthProvider } from "firebase/auth";

const provider = new FacebookAuthProvider();
// const auth = getAuth();

export async function handleFacebookLogin() {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;
  return {
    name: user.displayName,
    email: user.email,
  };
}
