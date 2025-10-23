
// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState, useEffect, MouseEvent } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook } from "react-icons/fa";
// import { auth, db } from "@/firebase";
// import {
//     loginWithGoogle,
//     loginWithEmail,
//     handleFacebookLogin,
// } from "@/firebaseauth";
// import { useAuth } from "@/authContext";
// import axios from "axios";
// import {
//     signInWithPopup,
//     sendPasswordResetEmail,
//     createUserWithEmailAndPassword,
//     User,
//     FacebookAuthProvider,
// } from "firebase/auth";
// import Popup from "../Navbar/Popup";
// import { doc, setDoc } from "firebase/firestore";

// interface LoginPageProps {
//     onLoginSuccess?: () => void; // callback prop
// }

// export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
//     const { user } = useAuth();
//     const router = useRouter();

//     const [isLogin, setIsLogin] = useState(true);
//     const [isLoggingIn, setIsLoggingIn] = useState(false);
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [username, setUsername] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [rememberMe, setRememberMe] = useState(false);
//     const [popupMessage, setPopupMessage] = useState<string | null>(null);
//     const [popupType, setPopupType] = useState<"success" | "error">("success");

//     const facebookProvider = new FacebookAuthProvider();

//     /** Auto-dismiss popup */
//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     /** Redirect if user is logged in */
//     useEffect(() => {
//         if (user) {
//             onLoginSuccess?.(); // notify parent
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess]);

//     /** 🔹 Email/Password Login */
//     const handleEmailLogin = async () => {
//         if (!email || !password) {
//             setPopupType("error");
//             setPopupMessage("Please enter email and password");
//             return;
//         }
//         setIsLoggingIn(true);
//         try {
//             await loginWithEmail(email, password);
//             setPopupType("success");
//             setPopupMessage("Login successful!");
//             onLoginSuccess?.();
//         } catch (err: any) {
//             setPopupType("error");
//             setPopupMessage(err.message);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     /** 🔹 Email/Password Signup */
//     const handleEmailSignup = async () => {
//         const trimmedEmail = email.trim();
//         const trimmedUsername = username.trim();
//         const trimmedPassword = password.trim();

//         if (!trimmedEmail || !trimmedUsername || !trimmedPassword) {
//             setPopupType("error");
//             setPopupMessage("Please enter email, username, and password");
//             return;
//         }
//         if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
//             setPopupType("error");
//             setPopupMessage("Invalid email format.");
//             return;
//         }
//         if (trimmedUsername.length < 3) {
//             setPopupType("error");
//             setPopupMessage("Username must be at least 3 characters long.");
//             return;
//         }
//         if (trimmedPassword.length < 6) {
//             setPopupType("error");
//             setPopupMessage("Password must be at least 6 characters long.");
//             return;
//         }

//         setIsLoggingIn(true);
//         try {
//             // 🔹 Step 1: Create Firebase user
//             const userCredential = await createUserWithEmailAndPassword(
//                 auth,
//                 trimmedEmail,
//                 trimmedPassword
//             );
//             const uid = userCredential.user.uid;

//             // 🔹 Step 2: Generate verification token
//             const token = crypto.randomUUID();

//             // 🔹 Step 3: Save user in Firestore
//             await setDoc(doc(db, "users", uid), {
//                 email: trimmedEmail,
//                 username: trimmedUsername,
//                 verified: false,
//                 verifyToken: token,
//             });

//             // 🔹 Step 4: Send Brevo verification email using Axios
//             const res = await axios.post("/api/sendVerificationEmail", {
//                 email: trimmedEmail,
//                 name: trimmedUsername,
//                 token,
//             });

//             if (res.data.success) {
//                 setPopupType("success");
//                 setPopupMessage("Verification email sent! Please check your inbox.");
//                 onLoginSuccess?.();
//             } else {
//                 setPopupType("error");
//                 setPopupMessage(res.data.error || "Failed to send verification email.");
//             }
//         } catch (err: any) {
//             console.error("Signup error:", err);
//             setPopupType("error");
//             setPopupMessage(err.message || "Signup failed.");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     /** 🔹 Google Login */
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             await loginWithGoogle();
//             setPopupType("success");
//             setPopupMessage("Login successful!");
//             onLoginSuccess?.();
//         } catch (err: any) {
//             setPopupType("error");
//             setPopupMessage(err.message);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     /** 🔹 Facebook Login */
//     const onFacebookLogin = async (event: MouseEvent<HTMLButtonElement>) => {
//         event.preventDefault();
//         setIsLoggingIn(true);
//         try {
//             await handleFacebookLogin();
//             setPopupType("success");
//             setPopupMessage("Login successful!");
//             onLoginSuccess?.();
//         } catch (err: any) {
//             setPopupType("error");
//             setPopupMessage(err.message);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     /** 🔹 Forgot Password */
//     const handleForgotPassword = async () => {
//         if (!email) {
//             setPopupType("error");
//             setPopupMessage("Please enter your email to reset password.");
//             return;
//         }
//         try {
//             await sendPasswordResetEmail(auth, email);
//             setPopupType("success");
//             setPopupMessage("Password reset email sent! Check your inbox.");
//         } catch (err: any) {
//             setPopupType("error");
//             setPopupMessage(err.message);
//         }
//     };

//     /** 🔹 Password strength indicator */
//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };

//     return (
//         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
//             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
//                 {/* Toggle Login / Signup */}
//                 <div className="flex w-full">
//                     <button
//                         onClick={() => setIsLogin(true)}
//                         className={`w-1/2 py-4 font-bold text-lg ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
//                             }`}
//                     >
//                         Log in
//                     </button>
//                     <button
//                         onClick={() => setIsLogin(false)}
//                         className={`w-1/2 py-4 font-bold text-lg ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
//                             }`}
//                     >
//                         Sign up
//                     </button>
//                 </div>

//                 {/* Popup */}
//                 {popupMessage && (
//                     <Popup
//                         message={popupMessage}
//                         type={popupType}
//                         onClose={() => setPopupMessage(null)}
//                     />
//                 )}

//                 {isLoggingIn && (
//                     <div className="flex justify-center items-center mt-2 gap-2">
//                         <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
//                         <span className="font-semibold">
//                             {isLogin ? "Logging in..." : "Signing up..."}
//                         </span>
//                     </div>
//                 )}

//                 {/* Forms */}
//                 <div className="px-6 py-4">
//                     {isLogin ? (
//                         <form className="flex flex-col space-y-4">
//                             <input
//                                 type="email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 placeholder="Enter email"
//                                 className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                             />

//                             <div className="relative">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     placeholder="Enter password"
//                                     className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute right-4 top-3 text-sm font-medium text-gray-600"
//                                 >
//                                     {showPassword ? "Hide" : "Show"}
//                                 </button>
//                             </div>

//                             <div className="flex justify-between items-center">
//                                 <label className="flex items-center gap-2 text-sm">
//                                     <input
//                                         type="checkbox"
//                                         checked={rememberMe}
//                                         onChange={() => setRememberMe(!rememberMe)}
//                                         className="accent-brown-bg"
//                                     />
//                                     Remember me
//                                 </label>
//                                 <button
//                                     type="button"
//                                     onClick={handleForgotPassword}
//                                     className="text-sm text-blue-600 hover:underline"
//                                 >
//                                     Forgot Password?
//                                 </button>
//                             </div>

//                             <button
//                                 type="button"
//                                 onClick={handleEmailLogin}
//                                 disabled={isLoggingIn}
//                                 className="w-full rounded-full brown-bg text-white py-3 font-bold text-lg"
//                             >
//                                 Login
//                             </button>

//                             <hr className="my-2" />

//                             {!user && (
//                                 <SocialButtons
//                                     handleGoogleLogin={handleGoogleLogin}
//                                     onFacebookLogin={onFacebookLogin}
//                                     isLoggingIn={isLoggingIn}
//                                     user={user}
//                                 />
//                             )}
//                         </form>
//                     ) : (
//                         <form className="flex flex-col space-y-4">
//                             <input
//                                 type="email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 placeholder="Enter email"
//                                 className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                             />
//                             <input
//                                 type="text"
//                                 value={username}
//                                 onChange={(e) => setUsername(e.target.value)}
//                                 placeholder="Choose username"
//                                 className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                             />
//                             <div className="relative">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     placeholder="Create password"
//                                     className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute right-4 top-3 text-sm font-medium text-gray-600"
//                                 >
//                                     {showPassword ? "Hide" : "Show"}
//                                 </button>
//                             </div>
//                             <p className="text-sm text-gray-500">
//                                 Strength: {getPasswordStrength(password)}
//                             </p>
//                             <button
//                                 type="button"
//                                 onClick={handleEmailSignup}
//                                 disabled={isLoggingIn}
//                                 className="w-full rounded-full brown-bg text-white py-3 font-bold text-lg"
//                             >
//                                 Create account
//                             </button>

//                             <hr className="my-2" />

//                             {!user && (
//                                 <SocialButtons
//                                     handleGoogleLogin={handleGoogleLogin}
//                                     onFacebookLogin={onFacebookLogin}
//                                     isLoggingIn={isLoggingIn}
//                                     user={user}
//                                 />
//                             )}
//                         </form>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }

// /** 🔹 Social Buttons */
// function SocialButtons({
//     handleGoogleLogin,
//     onFacebookLogin,
//     isLoggingIn,
//     user,
// }: {
//     handleGoogleLogin: () => void;
//     onFacebookLogin: (event: MouseEvent<HTMLButtonElement>) => void;
//     isLoggingIn: boolean;
//     user: User | null;
// }) {
//     return (
//         <div className="flex flex-col space-y-3">
//             <button
//                 type="button"
//                 onClick={handleGoogleLogin}
//                 disabled={!!user || isLoggingIn}
//                 className={`flex items-center justify-center gap-3 rounded-full border border-gray-300 py-2.5 font-bold text-lg hover:shadow-md transition ${!!user || isLoggingIn ? "opacity-50 cursor-not-allowed" : ""
//                     }`}
//             >
//                 <FaGoogle className="text-red-600" />
//                 Sign in with Google
//             </button>
//             <button
//                 type="button"
//                 onClick={onFacebookLogin}
//                 disabled={!!user || isLoggingIn}
//                 className={`flex items-center justify-center gap-3 rounded-full border border-gray-300 py-2.5 font-bold text-lg hover:shadow-md transition ${!!user || isLoggingIn ? "opacity-50 cursor-not-allowed" : ""
//                     }`}
//             >
//                 <FaFacebook className="text-sky-600" />
//                 Sign in with Facebook
//             </button>
//         </div>
//     );
// }











// /* eslint-disable @typescript-eslint/no-unused-vars */


// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState, useEffect, MouseEvent } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook } from "react-icons/fa";
// import { auth, db } from "@/firebase";
// import { loginWithGoogle, loginWithEmail, handleFacebookLogin } from "@/firebaseauth";
// import { v4 as uuidv4 } from "uuid";
// import { useAuth } from "@/authContext";
// import axios from "axios";
// import {
//     signInWithPopup,
//     sendPasswordResetEmail,
//     createUserWithEmailAndPassword,
//     User,
//     FacebookAuthProvider,
//     GoogleAuthProvider,
// } from "firebase/auth";
// import Popup from "../Navbar/Popup";
// import { doc, setDoc } from "firebase/firestore";

// interface LoginPageProps {
//     onLoginSuccess?: () => void; // callback prop
// }

// export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
//     const { user } = useAuth();
//     const router = useRouter();

//     const [isLogin, setIsLogin] = useState(true);
//     const [isLoggingIn, setIsLoggingIn] = useState(false);
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [username, setUsername] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [rememberMe, setRememberMe] = useState(false);

//     const [popupMessage, setPopupMessage] = useState<string | null>(null);
//     const [popupType, setPopupType] = useState<"success" | "error">("success");

//     const facebookProvider = new FacebookAuthProvider();

//     /** Auto-dismiss popup */
//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     /** Redirect if user is logged in */
//     useEffect(() => {
//         if (user) {
//             onLoginSuccess?.(); // notify parent
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess]);

//     /** 🔹 Email/Password Login */
//     const handleEmailLogin = async () => {
//         if (!email || !password) {
//             setPopupType("error");
//             setPopupMessage("Please enter email and password");
//             return;
//         }
//         setIsLoggingIn(true);
//         try {
//             await loginWithEmail(email, password);
//             setPopupType("success");
//             setPopupMessage("Login successful!");
//             onLoginSuccess?.();
//         } catch (err: any) {
//             setPopupType("error");
//             setPopupMessage(err.message);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     /** 🔹 Email/Password Signup */


//     const handleEmailSignup = async () => {
//         const trimmedEmail = email.trim();
//         const trimmedUsername = username.trim();
//         const trimmedPassword = password.trim();

//         if (!trimmedEmail || !trimmedUsername || !trimmedPassword) {
//             setPopupType("error");
//             setPopupMessage("Please enter email, username, and password");
//             return;
//         }

//         if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
//             setPopupType("error");
//             setPopupMessage("Invalid email format.");
//             return;
//         }

//         if (trimmedUsername.length < 3) {
//             setPopupType("error");
//             setPopupMessage("Username must be at least 3 characters long.");
//             return;
//         }

//         if (trimmedPassword.length < 6) {
//             setPopupType("error");
//             setPopupMessage("Password must be at least 6 characters long.");
//             return;
//         }

//         setIsLoggingIn(true);

//         try {
//             // 🔹 Step 1: Create Firebase user
//             const userCredential = await createUserWithEmailAndPassword(
//                 auth,
//                 trimmedEmail,
//                 trimmedPassword
//             );
//             const uid = userCredential.user.uid;

//             // 🔹 Step 2: Generate verification token
//             const token = crypto.randomUUID();

//             // 🔹 Step 3: Save user in Firestore
//             await setDoc(doc(db, "users", uid), {
//                 email: trimmedEmail,
//                 username: trimmedUsername,
//                 verified: false,
//                 verifyToken: token,
//             });

//             // 🔹 Step 4: Send Brevo verification email using Axios
//             const res = await axios.post("/api/sendVerificationEmail", {
//                 email: trimmedEmail,
//                 name: trimmedUsername,
//                 token,
//             });

//             if (res.data.success) {
//                 setPopupType("success");
//                 setPopupMessage("Verification email sent! Please check your inbox.");
//                 onLoginSuccess?.();
//             } else {
//                 setPopupType("error");
//                 setPopupMessage(res.data.error || "Failed to send verification email.");
//             }
//         } catch (err: any) {
//             console.error("Signup error:", err);
//             setPopupType("error");
//             setPopupMessage(err.message || "Signup failed.");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };



//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             // 1️⃣ Sign in with Google
//             const provider = new GoogleAuthProvider();
//             const result = await signInWithPopup(auth, provider);
//             const user = result.user;

//             // 2️⃣ Extract user details
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const token = uuidv4(); // you can also use user.uid if you want

//             console.log("✅ Logged in user:", { name, email });

//             // 3️⃣ Call your verification email API (only if email exists)
//             if (email) {
//                 const res = await fetch("/api/sendVerificationEmail", {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify({ email, name, token }),
//                 });

//                 const data = await res.json();

//                 if (data.success) {
//                     console.log("📧 Verification email sent:", data);
//                     setPopupType("success");
//                     setPopupMessage("Login successful! Verification email sent.");
//                 } else {
//                     console.error("Email send failed:", data.error);
//                     setPopupType("error");
//                     setPopupMessage("Login successful, but failed to send email.");
//                 }
//             }

//             // 4️⃣ Continue your login success flow
//             onLoginSuccess?.();
//         } catch (err: any) {
//             console.error("❌ Login error:", err);
//             setPopupType("error");
//             setPopupMessage(err.message);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };
//     /** 🔹 Microsoft Login */
//     // const onFacebookLogin = async (event: MouseEvent<HTMLButtonElement>) => {
//     //     event.preventDefault();
//     //     setIsLoggingIn(true);
//     //     try {
//     //         await signInWithPopup(auth, microsoftProvider);
//     //         setPopupType("success");
//     //         setPopupMessage("Login successful!");
//     //         onLoginSuccess?.();
//     //     } catch (err: any) {
//     //         setPopupType("error");
//     //         setPopupMessage(err.message);
//     //     } finally {
//     //         setIsLoggingIn(false);
//     //     }
//     // };






//     const handleFacebookLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             // 1️⃣ Sign in with Facebook
//             const provider = new FacebookAuthProvider();
//             const result = await signInWithPopup(auth, provider);
//             const user = result.user;

//             // 2️⃣ Extract user details
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const token = uuidv4(); // unique verification token

//             // console.log("✅ Facebook Logged in user:", { name, email });

//             // 3️⃣ Send verification email (only if email exists)
//             if (email) {
//                 const res = await fetch("/api/sendVerificationEmail", {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify({ email, name, token }),
//                 });

//                 const data = await res.json();

//                 if (data.success) {
//                     // console.log("📧 Verification email sent:", data);
//                     setPopupType("success");
//                     setPopupMessage("Facebook login successful! Verification email sent.");
//                 } else {
//                     console.error("Email send failed:", data.error);
//                     setPopupType("error");
//                     setPopupMessage("Login successful, but failed to send email.");
//                 }
//             } else {
//                 // console.warn("⚠️ Facebook user has no email associated.");
//                 setPopupType("error");
//                 setPopupMessage("Login successful, but email not available for verification.");
//             }

//             // 4️⃣ Continue your login success flow
//             onLoginSuccess?.();
//         } catch (err: any) {
//             // console.error("❌ Facebook Login error:", err);
//             setPopupType("error");
//             setPopupMessage(err.message);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };


//     /** 🔹 Forgot Password */
//     const handleForgotPassword = async () => {
//         if (!email) {
//             setPopupType("error");
//             setPopupMessage("Please enter your email to reset password.");
//             return;
//         }
//         try {
//             await sendPasswordResetEmail(auth, email);
//             setPopupType("success");
//             setPopupMessage("Password reset email sent! Check your inbox.");
//         } catch (err: any) {
//             setPopupType("error");
//             setPopupMessage(err.message);
//         }
//     };

//     /** 🔹 Password strength indicator */
//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };




//     return (
//         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
//             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
//                 {/* Toggle Login / Signup */}
//                 <div className="flex w-full">
//                     <button
//                         aria-label="Toggle Login and Signup"
//                         onClick={() => setIsLogin(true)}
//                         className={`w-1/2 py-4 font-bold text-lg ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}
//                     >
//                         Log in
//                     </button>
//                     <button
//                         aria-label="Toggle signup"
//                         onClick={() => setIsLogin(false)}
//                         className={`w-1/2 py-4 font-bold text-lg ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}
//                     >
//                         Sign up
//                     </button>
//                 </div>

//                 {/* Popup */}
//                 {popupMessage && (
//                     <Popup
//                         message={popupMessage}
//                         type={popupType}
//                         onClose={() => setPopupMessage(null)}
//                     />
//                 )}

//                 {isLoggingIn && (
//                     <div className="flex justify-center items-center mt-2 gap-2">
//                         <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
//                         <span className="font-semibold">
//                             {isLogin ? "Logging in..." : "Signing up..."}
//                         </span>
//                     </div>
//                 )}

//                 {/* Forms */}
//                 <div className="px-6 py-4">
//                     {isLogin ? (
//                         <form className="flex flex-col space-y-4">
//                             <input
//                                 type="email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 placeholder="Enter email"
//                                 className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                             />
//                             <div className="relative">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     placeholder="Enter password"
//                                     className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                                 />
//                                 <button
//                                     aria-label="show password"
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute right-4 top-3 text-sm font-medium text-gray-600"
//                                 >
//                                     {showPassword ? "Hide" : "Show"}
//                                 </button>
//                             </div>
//                             <div className="flex justify-between items-center">
//                                 <label className="flex items-center gap-2 text-sm">
//                                     <input
//                                         type="checkbox"
//                                         checked={rememberMe}
//                                         onChange={() => setRememberMe(!rememberMe)}
//                                         className="accent-brown-bg"
//                                     />
//                                     Remember me
//                                 </label>
//                                 <button
//                                     aria-label="Forgot password"
//                                     type="button"
//                                     onClick={handleForgotPassword}
//                                     className="text-sm text-blue-600 hover:underline"
//                                 >
//                                     Forgot Password?
//                                 </button>
//                             </div>
//                             <button
//                                 aria-label="Login"
//                                 type="button"
//                                 onClick={handleEmailLogin}
//                                 disabled={isLoggingIn}
//                                 className="w-full rounded-full brown-bg text-white py-3 font-bold text-lg"
//                             >
//                                 Login
//                             </button>
//                             <hr className="my-2" />
//                             {!user && (
//                                 <SocialButtons
//                                     aria-label="Login with social"
//                                     handleGoogleLogin={handleGoogleLogin}
//                                     onFacebookLogin={handleFacebookLogin}
//                                     isLoggingIn={isLoggingIn}
//                                     user={user}
//                                 />
//                             )}
//                         </form>
//                     ) : (
//                         <form className="flex flex-col space-y-4">
//                             <input
//                                 type="email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 placeholder="Enter email"
//                                 className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                             />
//                             <input
//                                 type="text"
//                                 value={username}
//                                 onChange={(e) => setUsername(e.target.value)}
//                                 placeholder="Choose username"
//                                 className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                             />
//                             <div className="relative">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     placeholder="Create password"
//                                     className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
//                                 />
//                                 <button
//                                     aria-label="show password"
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute right-4 top-3 text-sm font-medium text-gray-600"
//                                 >
//                                     {showPassword ? "Hide" : "Show"}
//                                 </button>
//                             </div>
//                             <p className="text-sm text-gray-500">
//                                 Strength: {getPasswordStrength(password)}
//                             </p>
//                             <button
//                                 aria-label="create account"
//                                 type="button"
//                                 onClick={handleEmailSignup}
//                                 disabled={isLoggingIn}
//                                 className="w-full rounded-full brown-bg text-white py-3 font-bold text-lg"
//                             >
//                                 Create account
//                             </button>
//                             <hr className="my-2" />
//                             {!user && (
//                                 <SocialButtons
//                                     aria-label="Login social"
//                                     handleGoogleLogin={handleGoogleLogin}
//                                     onFacebookLogin={handleFacebookLogin}
//                                     isLoggingIn={isLoggingIn}
//                                     user={user}
//                                 />
//                             )}
//                         </form>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }

// /** 🔹 Social Buttons */
// function SocialButtons({
//     handleGoogleLogin,
//     onFacebookLogin,
//     isLoggingIn,
//     user,
// }: {
//     handleGoogleLogin: () => void;
//     onFacebookLogin: (event: MouseEvent<HTMLButtonElement>) => void;
//     isLoggingIn: boolean;
//     user: User | null;
// }) {
//     return (
//         <div className="flex flex-col space-y-3">
//             <button
//                 aria-label="Sign in with Google"
//                 type="button"
//                 onClick={handleGoogleLogin}
//                 disabled={!!user || isLoggingIn}
//                 className={`flex items-center justify-center gap-3 rounded-full border border-gray-300 py-2.5 font-bold text-lg hover:shadow-md transition ${!!user || isLoggingIn ? "opacity-50 cursor-not-allowed" : ""}`}
//             >
//                 <FaGoogle className="text-red-600" /> Sign in with Google
//             </button>
//             <button
//                 aria-label="Sign in with Facebook"
//                 type="button"
//                 onClick={onFacebookLogin}
//                 disabled={!!user || isLoggingIn}
//                 className={`flex items-center justify-center gap-3 rounded-full border border-gray-300 py-2.5 font-bold text-lg hover:shadow-md transition ${!!user || isLoggingIn ? "opacity-50 cursor-not-allowed" : ""}`}
//             >
//                 <FaFacebook className="text-sky-600" /> Sign in with Facebook
//             </button>
//         </div>
//     );
// }





/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { auth, db } from "@/firebase";
import { v4 as uuidv4 } from "uuid";
import { useAuth } from "@/authContext";
import {
    sendEmailVerification,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signInWithPopup,
    User,
    UserCredential,
    FacebookAuthProvider,
    GoogleAuthProvider,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import Popup from "../Navbar/Popup";
import axios from "axios";

interface LoginPageProps {
    onLoginSuccess?: () => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
    const { user } = useAuth();
    const router = useRouter();

    const [isLogin, setIsLogin] = useState(true);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [popupMessage, setPopupMessage] = useState<string | null>(null);
    const [popupType, setPopupType] = useState<"success" | "error">("success");

    /** Auto-dismiss popup */
    useEffect(() => {
        if (popupMessage) {
            const timer = setTimeout(() => setPopupMessage(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [popupMessage]);

    /** Redirect if user already logged in */
    useEffect(() => {
        if (user?.emailVerified) {
            onLoginSuccess?.();
            router.push("/");
        }
    }, [user, router, onLoginSuccess]);

    /* 🔹 Email/Password Login (with verification check) */
    const handleEmailLogin = async () => {
        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        if (!trimmedEmail || !trimmedPassword) {
            setPopupType("error");
            setPopupMessage("Please enter email and password");
            return;
        }

        setIsLoggingIn(true);
        try {
            const userCredential: UserCredential = await signInWithEmailAndPassword(
                auth,
                trimmedEmail,
                trimmedPassword
            );
            const user = userCredential.user;

            if (!user.emailVerified) {
                await auth.signOut();
                setPopupType("error");
                setPopupMessage("Please verify your email before logging in.");
                return;
            }

            setPopupType("success");
            setPopupMessage("Login successful!");
            onLoginSuccess?.();
            router.push("/");
        } catch (err: any) {
            setPopupType("error");
            setPopupMessage(err.message);
        } finally {
            setIsLoggingIn(false);
        }
    };

    /* 🔹 Email/Password Signup (with Firebase email verification) */
    const handleEmailSignup = async () => {
        const trimmedEmail = email.trim();
        const trimmedUsername = username.trim();
        const trimmedPassword = password.trim();

        if (!trimmedEmail || !trimmedUsername || !trimmedPassword) {
            setPopupType("error");
            setPopupMessage("Please enter email, username, and password");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
            setPopupType("error");
            setPopupMessage("Invalid email format.");
            return;
        }

        if (trimmedUsername.length < 3) {
            setPopupType("error");
            setPopupMessage("Username must be at least 3 characters long.");
            return;
        }

        if (trimmedPassword.length < 6) {
            setPopupType("error");
            setPopupMessage("Password must be at least 6 characters long.");
            return;
        }

        setIsLoggingIn(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                trimmedEmail,
                trimmedPassword
            );
            const user = userCredential.user;

            // 🔹 Send Firebase verification email
            await sendEmailVerification(user);

            // 🔹 Save user info (unverified)
            await setDoc(doc(db, "users", user.uid), {
                email: trimmedEmail,
                username: trimmedUsername,
                verified: false,
                createdAt: new Date(),
            });

            // 🔹 Show popup
            setPopupType("success");
            setPopupMessage(
                "Verification link sent! Please check your email before logging in."
            );
        } catch (err: any) {
            console.error("Signup error:", err);
            setPopupType("error");
            setPopupMessage(err.message || "Signup failed.");
        } finally {
            setIsLoggingIn(false);
        }
    };

    /* 🔹 Google Login */
    const handleGoogleLogin = async () => {
        setIsLoggingIn(true);
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            const name = user.displayName || "Guest";
            const email = user.email;
            const token = uuidv4();

            if (email && user.emailVerified) {
                await setDoc(doc(db, "users", user.uid), {
                    email,
                    username: name,
                    verified: true,
                    provider: "google",
                    createdAt: new Date(),
                });
                setPopupType("success");
                setPopupMessage("Google login successful!");
                onLoginSuccess?.();
                router.push("/");
            } else {
                setPopupType("error");
                setPopupMessage("Please verify your Google account email.");
            }
        } catch (err: any) {
            setPopupType("error");
            setPopupMessage(err.message);
        } finally {
            setIsLoggingIn(false);
        }
    };

    /* 🔹 Facebook Login */
    const handleFacebookLogin = async () => {
        setIsLoggingIn(true);
        try {
            const provider = new FacebookAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            const name = user.displayName || "Guest";
            const email = user.email;

            if (email) {
                await setDoc(doc(db, "users", user.uid), {
                    email,
                    username: name,
                    verified: true,
                    provider: "facebook",
                    createdAt: new Date(),
                });
                setPopupType("success");
                setPopupMessage("Facebook login successful!");
                onLoginSuccess?.();
                router.push("/");
            } else {
                setPopupType("error");
                setPopupMessage("Facebook account has no email associated.");
            }
        } catch (err: any) {
            setPopupType("error");
            setPopupMessage(err.message);
        } finally {
            setIsLoggingIn(false);
        }
    };

    /* 🔹 Forgot Password */
    const handleForgotPassword = async () => {
        if (!email) {
            setPopupType("error");
            setPopupMessage("Please enter your email to reset password.");
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            setPopupType("success");
            setPopupMessage("Password reset email sent! Check your inbox.");
        } catch (err: any) {
            setPopupType("error");
            setPopupMessage(err.message);
        }
    };

    const getPasswordStrength = (pwd: string) => {
        if (pwd.length < 6) return "Weak";
        if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
        return "Medium";
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
                {/* Toggle Login / Signup */}
                <div className="flex w-full">
                    <button
                        aria-label="Toggle Login and Signup"
                        onClick={() => setIsLogin(true)}
                        className={`w-1/2 py-4 font-bold text-lg ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
                            }`}
                    >
                        Log in
                    </button>
                    <button
                        aria-label="Toggle signup"
                        onClick={() => setIsLogin(false)}
                        className={`w-1/2 py-4 font-bold text-lg ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
                            }`}
                    >
                        Sign up
                    </button>
                </div>

                {/* Popup */}
                {popupMessage && (
                    <Popup
                        message={popupMessage}
                        type={popupType}
                        onClose={() => setPopupMessage(null)}
                    />
                )}

                {isLoggingIn && (
                    <div className="flex justify-center items-center mt-2 gap-2">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
                        <span className="font-semibold">
                            {isLogin ? "Logging in..." : "Signing up..."}
                        </span>
                    </div>
                )}

                <div className="px-6 py-4">
                    {isLogin ? (
                        /* ---------- LOGIN FORM ---------- */
                        <form className="flex flex-col space-y-4">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter email"
                                className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
                            />
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                    className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
                                />
                                <button
                                    aria-label="show password"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3 text-sm font-medium text-gray-600"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            <div className="flex justify-between items-center">
                                <label className="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={() => setRememberMe(!rememberMe)}
                                        className="accent-brown-bg"
                                    />
                                    Remember me
                                </label>
                                <button
                                    aria-label="Forgot password"
                                    type="button"
                                    onClick={handleForgotPassword}
                                    className="text-sm text-blue-600 hover:underline"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                            <button
                                aria-label="Login"
                                type="button"
                                onClick={handleEmailLogin}
                                disabled={isLoggingIn}
                                className="w-full rounded-full brown-bg text-white py-3 font-bold text-lg"
                            >
                                Login
                            </button>
                            <hr className="my-2" />
                            <SocialButtons
                                handleGoogleLogin={handleGoogleLogin}
                                onFacebookLogin={handleFacebookLogin}
                                isLoggingIn={isLoggingIn}
                                user={user}
                            />
                        </form>
                    ) : (
                        /* ---------- SIGNUP FORM ---------- */
                        <form className="flex flex-col space-y-4">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter email"
                                className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
                            />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Choose username"
                                className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
                            />
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create password"
                                    className="w-full rounded-full bg-gray-200 px-6 py-3 font-semibold outline-none"
                                />
                                <button
                                    aria-label="show password"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3 text-sm font-medium text-gray-600"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            <p className="text-sm text-gray-500">
                                Strength: {getPasswordStrength(password)}
                            </p>
                            <button
                                aria-label="create account"
                                type="button"
                                onClick={handleEmailSignup}
                                disabled={isLoggingIn}
                                className="w-full rounded-full brown-bg text-white py-3 font-bold text-lg"
                            >
                                Create account
                            </button>
                            <hr className="my-2" />
                            <SocialButtons
                                handleGoogleLogin={handleGoogleLogin}
                                onFacebookLogin={handleFacebookLogin}
                                isLoggingIn={isLoggingIn}
                                user={user}
                            />
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}

/* 🔹 Social Buttons */
function SocialButtons({
    handleGoogleLogin,
    onFacebookLogin,
    isLoggingIn,
    user,
}: {
    handleGoogleLogin: () => void;
    onFacebookLogin: (event: MouseEvent<HTMLButtonElement>) => void;
    isLoggingIn: boolean;
    user: User | null;
}) {
    return (
        <div className="flex flex-col space-y-3">
            <button
                aria-label="Sign in with Google"
                type="button"
                onClick={handleGoogleLogin}
                disabled={!!user || isLoggingIn}
                className={`flex items-center justify-center gap-3 rounded-full border border-gray-300 py-2.5 font-bold text-lg hover:shadow-md transition ${!!user || isLoggingIn ? "opacity-50 cursor-not-allowed" : ""
                    }`}
            >
                <FaGoogle className="text-red-600" /> Sign in with Google
            </button>
            <button
                aria-label="Sign in with Facebook"
                type="button"
                onClick={onFacebookLogin}
                disabled={!!user || isLoggingIn}
                className={`flex items-center justify-center gap-3 rounded-full border border-gray-300 py-2.5 font-bold text-lg hover:shadow-md transition ${!!user || isLoggingIn ? "opacity-50 cursor-not-allowed" : ""
                    }`}
            >
                <FaFacebook className="text-sky-600" /> Sign in with Facebook
            </button>
        </div>
    );
}
