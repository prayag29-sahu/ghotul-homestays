
// // // // "use client";

// // // // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // // import React, { useEffect, useState } from "react";
// // // // import { useRouter } from "next/navigation";
// // // // import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
// // // // import { auth, db } from "@/firebase/client";
// // // // import { useAuth } from "@/authContext";
// // // // import axios from "axios";
// // // // import {
// // // //     signInWithPopup,
// // // //     sendPasswordResetEmail,
// // // //     createUserWithEmailAndPassword,
// // // //     signInWithEmailAndPassword,
// // // //     GoogleAuthProvider,
// // // //     FacebookAuthProvider,
// // // // } from "firebase/auth";
// // // // import { doc, setDoc, updateDoc } from "firebase/firestore";
// // // // import Popup from "../Navbar/Popup";
// // // // import { v4 as uuidv4 } from "uuid";

// // // // interface LoginPageProps {
// // // //     onLoginSuccess?: () => void;
// // // // }

// // // // const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// // // // export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
// // // //     const { user } = useAuth();
// // // //     const router = useRouter();

// // // //     const [isLogin, setIsLogin] = useState(true);
// // // //     const [isLoggingIn, setIsLoggingIn] = useState(false);
// // // //     const [email, setEmail] = useState("");
// // // //     const [password, setPassword] = useState("");
// // // //     const [username, setUsername] = useState("");
// // // //     const [showPassword, setShowPassword] = useState(false);
// // // //     const [rememberMe, setRememberMe] = useState(false);
// // // //     const [popupMessage, setPopupMessage] = useState<string | null>(null);
// // // //     const [popupType, setPopupType] = useState<"success" | "error">("success");

// // // //     // OTP states
// // // //     const [showOtpPopup, setShowOtpPopup] = useState(false);
// // // //     const [otp, setOtp] = useState("");
// // // //     const [isVerifying, setIsVerifying] = useState(false);

// // // //     // controls redirect while signup pending
// // // //     const [isSignupPending, setIsSignupPending] = useState(false);

// // // //     // temp data stored until OTP verified
// // // //     const [tempUid, setTempUid] = useState<string | null>(null);
// // // //     const [tempSignupData, setTempSignupData] = useState<{
// // // //         email: string;
// // // //         username: string;
// // // //         password: string;
// // // //     } | null>(null);

// // // //     // popup auto-hide
// // // //     useEffect(() => {
// // // //         if (popupMessage) {
// // // //             const t = setTimeout(() => setPopupMessage(null), 4000);
// // // //             return () => clearTimeout(t);
// // // //         }
// // // //     }, [popupMessage]);

// // // //     // Prevent immediate redirect if signup is pending (so user stays to verify)
// // // //     useEffect(() => {
// // // //         if (user && !isSignupPending) {
// // // //             onLoginSuccess?.();
// // // //             router.push("/");
// // // //         }
// // // //     }, [user, onLoginSuccess, router, isSignupPending]);

// // // //     const showPopup = (msg: string, type: "success" | "error") => {
// // // //         setPopupMessage(msg);
// // // //         setPopupType(type);
// // // //     };

// // // //     // ---------- LOGIN ----------
// // // //     const handleEmailLogin = async () => {
// // // //         if (!email || !password) return showPopup("Please enter email and password", "error");
// // // //         setIsLoggingIn(true);
// // // //         try {
// // // //             await signInWithEmailAndPassword(auth, email, password);
// // // //             if (rememberMe) localStorage.setItem("rememberEmail", email);
// // // //             showPopup("Login successful!", "success");
// // // //             onLoginSuccess?.();
// // // //             // Auth listener / effect will redirect if allowed
// // // //         } catch (err: any) {
// // // //             showPopup(err?.message || "Login failed", "error");
// // // //         } finally {
// // // //             setIsLoggingIn(false);
// // // //         }
// // // //     };

// // // //     // ---------- SIGNUP (REQUEST OTP) ----------
// // // //     const handleEmailSignup = async () => {
// // // //         if (!email.trim() || !username.trim() || !password.trim()) {
// // // //             return showPopup("Please fill all fields", "error");
// // // //         }

// // // //         setIsLoggingIn(true);
// // // //         setIsSignupPending(true);

// // // //         try {
// // // //             // Generate a temporary UID for pending user record on backend
// // // //             const temp = uuidv4();

// // // //             // Save temp signup data locally until OTP verification
// // // //             setTempSignupData({
// // // //                 email,
// // // //                 username,
// // // //                 password,
// // // //             });
// // // //             setTempUid(temp);

// // // //             // Ask backend to send OTP
// // // //             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
// // // //                 email,
// // // //                 name: username,
// // // //                 uid: temp,
// // // //             });

// // // //             if (otpResponse?.data?.success) {
// // // //                 showPopup("OTP sent to your email!", "success");
// // // //                 setShowOtpPopup(true);
// // // //             } else {
// // // //                 // rollback
// // // //                 setIsSignupPending(false);
// // // //                 setTempUid(null);
// // // //                 setTempSignupData(null);
// // // //                 throw new Error(otpResponse?.data?.error || "Failed to send OTP");
// // // //             }
// // // //         } catch (err: any) {
// // // //             setIsSignupPending(false);
// // // //             setTempUid(null);
// // // //             setTempSignupData(null);
// // // //             showPopup(err?.message || "Signup failed", "error");
// // // //         } finally {
// // // //             setIsLoggingIn(false);
// // // //         }
// // // //     };

// // // //     // ---------- VERIFY OTP ----------
// // // //     const handleVerifyOtp = async () => {
// // // //         if (!otp.trim()) return showPopup("Enter your OTP", "error");
// // // //         if (!tempUid || !tempSignupData) return showPopup("Session expired, please retry signup", "error");

// // // //         setIsVerifying(true);
// // // //         try {
// // // //             // 1) verify OTP with backend
// // // //             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
// // // //                 email: tempSignupData.email,
// // // //                 uid: tempUid,
// // // //                 otp: otp.trim(),
// // // //             });

// // // //             if (res?.data?.success) {
// // // //                 // 2) OTP OK → create the Firebase user now
// // // //                 // (if by any chance the user already exists, this will throw, handle gracefully)
// // // //                 try {
// // // //                     const userCredential = await createUserWithEmailAndPassword(auth, tempSignupData.email, tempSignupData.password);
// // // //                     const createdUid = userCredential.user.uid;

// // // //                     // Write final verified user doc to Firestore
// // // //                     await setDoc(doc(db, "users", createdUid), {
// // // //                         email: tempSignupData.email,
// // // //                         username: tempSignupData.username,
// // // //                         verified: true,
// // // //                         verifiedAt: new Date().toISOString(),
// // // //                         createdAt: new Date().toISOString(),
// // // //                     });

// // // //                     // success UX
// // // //                     showPopup("Email verified & account created!", "success");

// // // //                     // cleanup local temp state and close popup
// // // //                     setShowOtpPopup(false);
// // // //                     setIsSignupPending(false);
// // // //                     setOtp("");
// // // //                     setTempUid(null);
// // // //                     setTempSignupData(null);

// // // //                     onLoginSuccess?.();
// // // //                     router.push("/");
// // // //                 } catch (createErr: any) {
// // // //                     // if firebase account creation failed, surface a helpful message
// // // //                     console.error("Firebase create user error:", createErr);
// // // //                     // rollback signup pending so UI returns to login/join
// // // //                     setIsSignupPending(false);
// // // //                     showPopup(createErr?.message || "Account creation failed after OTP", "error");
// // // //                 }
// // // //             } else {
// // // //                 // backend said OTP invalid/expired ...
// // // //                 showPopup(res?.data?.error || "Invalid OTP", "error");
// // // //             }
// // // //         } catch (err: any) {
// // // //             console.error("Verification Error:", err);
// // // //             showPopup(err?.response?.data?.error || err?.message || "Verification failed. Please try again.", "error");
// // // //         } finally {
// // // //             setIsVerifying(false);
// // // //         }
// // // //     };

// // // //     // ---------- SOCIAL (Google/Facebook) - sends OTP and shows popup (user doc created unverified)
// // // //     const handleGoogleLogin = async () => {
// // // //         setIsLoggingIn(true);
// // // //         setIsSignupPending(true);
// // // //         try {
// // // //             const provider = new GoogleAuthProvider();
// // // //             provider.setCustomParameters({ prompt: "select_account" });
// // // //             const result = await signInWithPopup(auth, provider);
// // // //             const u = result.user;
// // // //             const name = u.displayName || "Guest";
// // // //             const emailAddr = u.email;
// // // //             const uid = u.uid;

// // // //             // Ensure user doc exists as unverified
// // // //             if (uid) {
// // // //                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
// // // //             }

// // // //             if (emailAddr) {
// // // //                 // Use their firebase uid as uid to send OTP
// // // //                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
// // // //                     email: emailAddr,
// // // //                     name,
// // // //                     uid,
// // // //                 });

// // // //                 setTempUid(uid);
// // // //                 setTempSignupData({ email: emailAddr, username: name, password: "" }); // password not used for social
// // // //                 setShowOtpPopup(true);
// // // //                 showPopup("OTP sent to your email!", "success");
// // // //             } else {
// // // //                 showPopup("Could not get email from Google", "error");
// // // //                 setIsSignupPending(false);
// // // //             }
// // // //         } catch (err: any) {
// // // //             console.error(err);
// // // //             showPopup(err?.message || "Social login failed", "error");
// // // //             setIsSignupPending(false);
// // // //         } finally {
// // // //             setIsLoggingIn(false);
// // // //         }
// // // //     };

// // // //     const handleFacebookLogin = async () => {
// // // //         setIsLoggingIn(true);
// // // //         setIsSignupPending(true);
// // // //         try {
// // // //             const provider = new FacebookAuthProvider();
// // // //             const result = await signInWithPopup(auth, provider);
// // // //             const u = result.user;
// // // //             const name = u.displayName || "Guest";
// // // //             const emailAddr = u.email;
// // // //             const uid = u.uid;

// // // //             if (uid) {
// // // //                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
// // // //             }

// // // //             if (emailAddr) {
// // // //                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
// // // //                     email: emailAddr,
// // // //                     name,
// // // //                     uid,
// // // //                 });

// // // //                 setTempUid(uid);
// // // //                 setTempSignupData({ email: emailAddr, username: name, password: "" });
// // // //                 setShowOtpPopup(true);
// // // //                 showPopup("OTP sent to your email!", "success");
// // // //             } else {
// // // //                 showPopup("Could not get email from Facebook", "error");
// // // //                 setIsSignupPending(false);
// // // //             }
// // // //         } catch (err: any) {
// // // //             console.error(err);
// // // //             showPopup(err?.message || "Social login failed", "error");
// // // //             setIsSignupPending(false);
// // // //         } finally {
// // // //             setIsLoggingIn(false);
// // // //         }
// // // //     };

// // // //     // ---------- Forgot password ----------
// // // //     const handleForgotPassword = async () => {
// // // //         if (!email) return showPopup("Enter your email to reset password", "error");
// // // //         try {
// // // //             await sendPasswordResetEmail(auth, email);
// // // //             showPopup("Password reset email sent!", "success");
// // // //         } catch (err: any) {
// // // //             showPopup(err?.message || "Reset failed", "error");
// // // //         }
// // // //     };

// // // //     const getPasswordStrength = (pwd: string) => {
// // // //         if (pwd.length < 6) return "Weak";
// // // //         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
// // // //         return "Medium";
// // // //     };

// // // //     // ---------- JSX ----------
// // // //     return (
// // // //         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
// // // //             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
// // // //                 {/* Tabs */}
// // // //                 <div className="flex w-full">
// // // //                     <button onClick={() => setIsLogin(true)} className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Log in</button>
// // // //                     <button onClick={() => setIsLogin(false)} className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Sign up</button>
// // // //                 </div>

// // // //                 {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

// // // //                 {/* Form */}
// // // //                 <div className="px-6 py-4 space-y-4">
// // // //                     {!isLogin && <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />}

// // // //                     <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />

// // // //                     <div className="relative">
// // // //                         <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />
// // // //                         <button onClick={() => setShowPassword(!showPassword)} type="button" className="absolute right-4 top-3 text-gray-500">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
// // // //                     </div>

// // // //                     {!isLogin && (
// // // //                         <p className="text-sm text-gray-500">
// // // //                             Password strength:{" "}
// // // //                             <span className={getPasswordStrength(password) === "Weak" ? "text-red-500" : getPasswordStrength(password) === "Medium" ? "text-yellow-500" : "text-green-600"}>
// // // //                                 {getPasswordStrength(password)}
// // // //                             </span>
// // // //                         </p>
// // // //                     )}

// // // //                     {isLogin && (
// // // //                         <div className="flex justify-between items-center text-sm">
// // // //                             <label className="flex items-center gap-2">
// // // //                                 <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember me
// // // //                             </label>
// // // //                             <button onClick={handleForgotPassword} className="text-brown-600 hover:underline">Forgot Password?</button>
// // // //                         </div>
// // // //                     )}

// // // //                     <button onClick={isLogin ? handleEmailLogin : handleEmailSignup} disabled={isLoggingIn} className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition">
// // // //                         {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
// // // //                     </button>

// // // //                     <div className="flex items-center gap-3">
// // // //                         <hr className="flex-1 border-gray-300" />
// // // //                         <span className="text-gray-500 text-sm">or</span>
// // // //                         <hr className="flex-1 border-gray-300" />
// // // //                     </div>

// // // //                     <div className="flex justify-center gap-4">
// // // //                         <button onClick={handleGoogleLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaGoogle className="text-red-500" /> Google</button>
// // // //                         <button onClick={handleFacebookLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaFacebook className="text-blue-600" /> Facebook</button>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>

// // // //             {/* OTP popup */}
// // // //             {showOtpPopup && (
// // // //                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// // // //                     <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
// // // //                         <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
// // // //                         <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>

// // // //                         <input
// // // //                             type="text"
// // // //                             value={otp}
// // // //                             maxLength={6}
// // // //                             onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
// // // //                             onKeyDown={(e) => { if (e.key === "Enter") handleVerifyOtp(); }}
// // // //                             className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none"
// // // //                             placeholder="------"
// // // //                         />

// // // //                         <div className="flex justify-center gap-3 mt-5">
// // // //                             <button onClick={handleVerifyOtp} disabled={isVerifying} className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
// // // //                                 {isVerifying ? "Verifying..." : "Verify OTP"}
// // // //                             </button>
// // // //                             <button onClick={() => {
// // // //                                 // Cancel signup flow — DO NOT create Firebase user
// // // //                                 setShowOtpPopup(false);
// // // //                                 setIsSignupPending(false);
// // // //                                 setOtp("");
// // // //                                 setTempUid(null);
// // // //                                 setTempSignupData(null);
// // // //                                 showPopup("Signup cancelled. OTP not verified.", "error");
// // // //                             }} className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
// // // //                                 Cancel
// // // //                             </button>
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
// // // //             )}
// // // //         </div>
// // // //     );
// // // // }



// // "use client";

// // /* eslint-disable @typescript-eslint/no-explicit-any */
// // import React, { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
// // import { auth, db } from "@/firebase/client";
// // import { useAuth } from "@/authContext";
// // import axios from "axios";
// // import {
// //     signInWithPopup,
// //     sendPasswordResetEmail,
// //     createUserWithEmailAndPassword,
// //     signInWithEmailAndPassword,
// //     GoogleAuthProvider,
// //     FacebookAuthProvider,
// // } from "firebase/auth";
// // import { doc, setDoc } from "firebase/firestore";
// // import Popup from "../Navbar/Popup";
// // import { v4 as uuidv4 } from "uuid";
// // import { motion, AnimatePresence } from "framer-motion";


// // interface LoginPageProps {
// //     onLoginSuccess?: () => void;
// // }

// // const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// // export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
// //     const { user } = useAuth();
// //     const router = useRouter();

// //     const [isLogin, setIsLogin] = useState(true);
// //     const [isLoggingIn, setIsLoggingIn] = useState(false);
// //     const [email, setEmail] = useState("");
// //     const [password, setPassword] = useState("");
// //     const [username, setUsername] = useState("");
// //     const [showPassword, setShowPassword] = useState(false);
// //     const [rememberMe, setRememberMe] = useState(false);
// //     const [popupMessage, setPopupMessage] = useState<string | null>(null);
// //     const [popupType, setPopupType] = useState<"success" | "error">("success");

// //     // OTP states
// //     const [showOtpPopup, setShowOtpPopup] = useState(false);
// //     const [otp, setOtp] = useState("");
// //     const [isVerifying, setIsVerifying] = useState(false);
// //     const [otpError, setOtpError] = useState(""); // ✅ new state for real-world invalid OTP line

// //     // controls redirect while signup pending
// //     const [isSignupPending, setIsSignupPending] = useState(false);

// //     // temp data stored until OTP verified
// //     const [tempUid, setTempUid] = useState<string | null>(null);
// //     const [tempSignupData, setTempSignupData] = useState<{
// //         email: string;
// //         username: string;
// //         password: string;
// //     } | null>(null);

// //     // popup auto-hide
// //     useEffect(() => {
// //         if (popupMessage) {
// //             const t = setTimeout(() => setPopupMessage(null), 4000);
// //             return () => clearTimeout(t);
// //         }
// //     }, [popupMessage]);

// //     // Prevent immediate redirect if signup is pending (so user stays to verify)
// //     useEffect(() => {
// //         if (user && !isSignupPending) {
// //             onLoginSuccess?.();
// //             router.push("/");
// //         }
// //     }, [user, onLoginSuccess, router, isSignupPending]);

// //     const showPopup = (msg: string, type: "success" | "error") => {
// //         setPopupMessage(msg);
// //         setPopupType(type);
// //     };

// //     // ---------- LOGIN ----------
// //     const handleEmailLogin = async () => {
// //         if (!email || !password) return showPopup("Please enter email and password", "error");
// //         setIsLoggingIn(true);
// //         try {
// //             await signInWithEmailAndPassword(auth, email, password);
// //             if (rememberMe) localStorage.setItem("rememberEmail", email);
// //             showPopup("Login successful!", "success");
// //             onLoginSuccess?.();
// //         } catch (err: any) {
// //             showPopup(err?.message || "Login failed", "error");
// //         } finally {
// //             setIsLoggingIn(false);
// //         }
// //     };

// //     // ---------- SIGNUP (REQUEST OTP) ----------
// //     const handleEmailSignup = async () => {
// //         if (!email.trim() || !username.trim() || !password.trim()) {
// //             return showPopup("Please fill all fields", "error");
// //         }

// //         setIsLoggingIn(true);
// //         setIsSignupPending(true);

// //         try {
// //             const temp = uuidv4();
// //             setTempSignupData({ email, username, password });
// //             setTempUid(temp);

// //             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
// //                 email,
// //                 name: username,
// //                 uid: temp,
// //             });

// //             if (otpResponse?.data?.success) {
// //                 showPopup("OTP sent to your email!", "success");
// //                 setShowOtpPopup(true);
// //             } else {
// //                 setIsSignupPending(false);
// //                 setTempUid(null);
// //                 setTempSignupData(null);
// //                 throw new Error(otpResponse?.data?.error || "Failed to send OTP");
// //             }
// //         } catch (err: any) {
// //             setIsSignupPending(false);
// //             setTempUid(null);
// //             setTempSignupData(null);
// //             showPopup(err?.message || "Signup failed", "error");
// //         } finally {
// //             setIsLoggingIn(false);
// //         }
// //     };

// //     // ---------- VERIFY OTP ----------
// //     const handleVerifyOtp = async () => {
// //         setOtpError(""); // reset old error
// //         if (!otp.trim()) return showPopup("Enter your OTP", "error");
// //         if (!tempUid || !tempSignupData) return showPopup("Session expired, please retry signup", "error");

// //         setIsVerifying(true);
// //         try {
// //             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
// //                 email: tempSignupData.email,
// //                 uid: tempUid,
// //                 otp: otp.trim(),
// //             });

// //             if (res?.data?.success) {
// //                 try {
// //                     const userCredential = await createUserWithEmailAndPassword(auth, tempSignupData.email, tempSignupData.password);
// //                     const createdUid = userCredential.user.uid;

// //                     await setDoc(doc(db, "users", createdUid), {
// //                         email: tempSignupData.email,
// //                         username: tempSignupData.username,
// //                         verified: true,
// //                         verifiedAt: new Date().toISOString(),
// //                         createdAt: new Date().toISOString(),
// //                     });

// //                     showPopup("Email verified & account created!", "success");
// //                     setShowOtpPopup(false);
// //                     setIsSignupPending(false);
// //                     setOtp("");
// //                     setTempUid(null);
// //                     setTempSignupData(null);
// //                     onLoginSuccess?.();
// //                     router.push("/");
// //                 } catch (createErr: any) {
// //                     console.error("Firebase create user error:", createErr);
// //                     setIsSignupPending(false);
// //                     showPopup(createErr?.message || "Account creation failed after OTP", "error");
// //                 }
// //             } else {
// //                 // backend OTP invalid → show red line
// //                 setOtpError("❌ Invalid OTP, please try again.");
// //                 showPopup(res?.data?.error || "Invalid OTP", "error");
// //             }
// //         } catch (err: any) {
// //             console.error("Verification Error:", err);
// //             setOtpError("❌ Invalid OTP enter. Please try again.");
// //             showPopup(err?.response?.data?.error || err?.message || "Verification failed", "error");
// //         } finally {
// //             setIsVerifying(false);
// //         }
// //     };

// //     // ---------- SOCIAL ----------
// //     const handleGoogleLogin = async () => {
// //         setIsLoggingIn(true);
// //         setIsSignupPending(true);
// //         try {
// //             const provider = new GoogleAuthProvider();
// //             provider.setCustomParameters({ prompt: "select_account" });
// //             const result = await signInWithPopup(auth, provider);
// //             const u = result.user;
// //             const name = u.displayName || "Guest";
// //             const emailAddr = u.email;
// //             const uid = u.uid;

// //             if (uid) {
// //                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
// //             }

// //             if (emailAddr) {
// //                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
// //                     email: emailAddr,
// //                     name,
// //                     uid,
// //                 });

// //                 setTempUid(uid);
// //                 setTempSignupData({ email: emailAddr, username: name, password: "" });
// //                 setShowOtpPopup(true);
// //                 showPopup("OTP sent to your email!", "success");
// //             } else {
// //                 showPopup("Could not get email from Google", "error");
// //                 setIsSignupPending(false);
// //             }
// //         } catch (err: any) {
// //             console.error(err);
// //             showPopup(err?.message || "Social login failed", "error");
// //             setIsSignupPending(false);
// //         } finally {
// //             setIsLoggingIn(false);
// //         }
// //     };

// //     const handleFacebookLogin = async () => {
// //         setIsLoggingIn(true);
// //         setIsSignupPending(true);
// //         try {
// //             const provider = new FacebookAuthProvider();
// //             const result = await signInWithPopup(auth, provider);
// //             const u = result.user;
// //             const name = u.displayName || "Guest";
// //             const emailAddr = u.email;
// //             const uid = u.uid;

// //             if (uid) {
// //                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
// //             }

// //             if (emailAddr) {
// //                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
// //                     email: emailAddr,
// //                     name,
// //                     uid,
// //                 });

// //                 setTempUid(uid);
// //                 setTempSignupData({ email: emailAddr, username: name, password: "" });
// //                 setShowOtpPopup(true);
// //                 showPopup("OTP sent to your email!", "success");
// //             } else {
// //                 showPopup("Could not get email from Facebook", "error");
// //                 setIsSignupPending(false);
// //             }
// //         } catch (err: any) {
// //             console.error(err);
// //             showPopup(err?.message || "Social login failed", "error");
// //             setIsSignupPending(false);
// //         } finally {
// //             setIsLoggingIn(false);
// //         }
// //     };

// //     // ---------- Forgot password ----------
// //     const handleForgotPassword = async () => {
// //         if (!email) return showPopup("Enter your email to reset password", "error");
// //         try {
// //             await sendPasswordResetEmail(auth, email);
// //             showPopup("Password reset email sent!", "success");
// //         } catch (err: any) {
// //             showPopup(err?.message || "Reset failed", "error");
// //         }
// //     };

// //     const getPasswordStrength = (pwd: string) => {
// //         if (pwd.length < 6) return "Weak";
// //         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
// //         return "Medium";
// //     };

// //     // ---------- JSX ----------
// //     return (
// //         <div className="flex items-center justify-center min-h-[55vh]  px-2">

// //             <div className="relative w-full max-w-md bg-[#f8f4ef] rounded-2xl shadow-2xl border border-[#e6d8c3] overflow-hidden transition-all duration-500 transform hover:scale-[1.01]">
// //                 {/* Tabs */}
// //                 <div className="flex w-full">
// //                     <button
// //                         onClick={() => setIsLogin(true)}
// //                         className={`w-1/2 py-4 font-semibold text-lg transition-all duration-300 ${isLogin
// //                             ? "bg-[#7b4b2a] text-white"
// //                             : "bg-[#f8f4ef] text-[#7b4b2a] border-b-2 border-transparent hover:border-[#7b4b2a]"
// //                             }`}
// //                     >
// //                         Log In
// //                     </button>
// //                     <button
// //                         onClick={() => setIsLogin(false)}
// //                         className={`w-1/2 py-4 font-semibold text-lg transition-all duration-300 ${!isLogin
// //                             ? "bg-[#7b4b2a] text-white"
// //                             : "bg-[#f8f4ef] text-[#7b4b2a] border-b-2 border-transparent hover:border-[#7b4b2a]"
// //                             }`}
// //                     >
// //                         Sign Up
// //                     </button>
// //                 </div>

// //                 {/* Popup */}
// //                 {popupMessage && (
// //                     <Popup
// //                         message={popupMessage}
// //                         type={popupType}
// //                         onClose={() => setPopupMessage(null)}
// //                     />
// //                 )}

// //                 {/* Form */}
// //                 <div className="px-8 py-6 space-y-5">
// //                     {!isLogin && (
// //                         <input
// //                             type="text"
// //                             placeholder="Username"
// //                             value={username}
// //                             onChange={(e) => setUsername(e.target.value)}
// //                             className="w-full border border-[#d4c4a8] bg-[#fcfaf7] text-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#7b4b2a]"
// //                         />
// //                     )}

// //                     <input
// //                         type="email"
// //                         placeholder="Email address"
// //                         value={email}
// //                         onChange={(e) => setEmail(e.target.value)}
// //                         className="w-full border border-[#d4c4a8] bg-[#fcfaf7] text-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#7b4b2a]"
// //                     />

// //                     <div className="relative">
// //                         <input
// //                             type={showPassword ? "text" : "password"}
// //                             placeholder="Password"
// //                             value={password}
// //                             onChange={(e) => setPassword(e.target.value)}
// //                             className="w-full border border-[#d4c4a8] bg-[#fcfaf7] text-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#7b4b2a]"
// //                         />
// //                         <button
// //                             onClick={() => setShowPassword(!showPassword)}
// //                             type="button"
// //                             className="absolute right-4 top-3 text-[#7b4b2a]"
// //                         >
// //                         </button>
// //                     </div>

// //                     {!isLogin && (
// //                         <p className="text-sm text-gray-600">
// //                             Password strength:{" "}
// //                             <span
// //                                 className={`${getPasswordStrength(password) === "Weak"
// //                                     ? "text-red-500"
// //                                     : getPasswordStrength(password) === "Medium"
// //                                         ? "text-yellow-500"
// //                                         : "text-green-600"
// //                                     } font-medium`}
// //                             >
// //                                 {getPasswordStrength(password)}
// //                             </span>
// //                         </p>
// //                     )}

// //                     {isLogin && (
// //                         <div className="flex justify-between items-center text-sm">
// //                             <label className="flex items-center gap-2 text-gray-700">
// //                                 <input
// //                                     type="checkbox"
// //                                     checked={rememberMe}
// //                                     onChange={(e) => setRememberMe(e.target.checked)}
// //                                     className="accent-[#7b4b2a]"
// //                                 />
// //                                 Remember me
// //                             </label>
// //                             <button
// //                                 onClick={handleForgotPassword}
// //                                 className="text-[#7b4b2a] font-medium hover:underline"
// //                             >
// //                                 Forgot Password?
// //                             </button>
// //                         </div>
// //                     )}

// //                     <button
// //                         onClick={isLogin ? handleEmailLogin : handleEmailSignup}
// //                         disabled={isLoggingIn}
// //                         className="w-full bg-[#7b4b2a] text-white py-3 rounded-lg font-semibold hover:bg-[#633c22] transition-all duration-300"
// //                     >
// //                         {isLoggingIn
// //                             ? "Processing..."
// //                             : isLogin
// //                                 ? "Log In"
// //                                 : "Create Account"}
// //                     </button>

// //                     <div className="flex items-center gap-3">
// //                         <hr className="flex-1 border-[#d4c4a8]" />
// //                         <span className="text-gray-500 text-sm">or</span>
// //                         <hr className="flex-1 border-[#d4c4a8]" />
// //                     </div>

// //                     <div className="flex justify-center gap-4">
// //                         <button
// //                             onClick={handleGoogleLogin}
// //                             className="flex items-center gap-2 border border-[#d4c4a8] bg-[#fcfaf7] rounded-lg px-4 py-2 hover:bg-[#f1e8dc] transition text-[#7b4b2a]"
// //                         >
// //                             <FaGoogle className="text-red-500" /> Google
// //                         </button>
// //                         <button
// //                             onClick={handleFacebookLogin}
// //                             className="flex items-center gap-2 border border-[#d4c4a8] bg-[#fcfaf7] rounded-lg px-4 py-2 hover:bg-[#f1e8dc] transition text-[#7b4b2a]"
// //                         >
// //                             <FaFacebook className="text-blue-600" /> Facebook
// //                         </button>
// //                     </div>
// //                 </div>
// //             </div>



// //             {/* ✅ OTP popup with real-world invalid otp paragraph */}
// //             {showOtpPopup && (
// //                 <div className="fixed inset-0 light-brown-bg bg-opacity-50 flex items-center justify-center z-50">
// //                     <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
// //                         <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
// //                         <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>

// //                         <input
// //                             type="text"
// //                             value={otp}
// //                             maxLength={6}
// //                             onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
// //                             onKeyDown={(e) => { if (e.key === "Enter") handleVerifyOtp(); }}
// //                             className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none"
// //                             placeholder="------"
// //                         />

// //                         {/* ✅ Real-world invalid OTP message */}
// //                         {otpError && (
// //                             <p className="text-red-500 text-sm mt-3">{otpError}</p>
// //                         )}

// //                         <div className="flex justify-center gap-3 mt-5">
// //                             <button onClick={handleVerifyOtp} disabled={isVerifying} className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
// //                                 {isVerifying ? "Verifying..." : "Verify OTP"}
// //                             </button>
// //                             <button
// //                                 onClick={() => {
// //                                     setShowOtpPopup(false);
// //                                     setIsSignupPending(false);
// //                                     setOtp("");
// //                                     setOtpError(""); // reset error on cancel
// //                                     setTempUid(null);
// //                                     setTempSignupData(null);
// //                                     showPopup("Signup cancelled. OTP not verified.", "error");
// //                                 }}
// //                                 className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
// //                             >
// //                                 Cancel
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // }




















// // LoginPageGhotul.tsx
// "use client";

// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook } from "react-icons/fa";
// import { auth, db } from "@/firebase/client";
// import { useAuth } from "@/authContext";
// import axios from "axios";
// import {
//     signInWithPopup,
//     sendPasswordResetEmail,
//     createUserWithEmailAndPassword,
//     signInWithEmailAndPassword,
//     GoogleAuthProvider,
//     FacebookAuthProvider,
// } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";
// import { v4 as uuidv4 } from "uuid";
// import { motion } from "framer-motion";

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// export default function LoginPageGhotul({ onLoginSuccess }: LoginPageProps) {
//     const { user } = useAuth();
//     const router = useRouter();

//     // UI state (isLogin true => show login left panel active)
//     const [isLogin, setIsLogin] = useState(true);

//     // auth states (preserved original logic)
//     const [isLoggingIn, setIsLoggingIn] = useState(false);
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [username, setUsername] = useState("");
//     const [showPassword, setShowPassword] = useState(false);
//     const [rememberMe, setRememberMe] = useState(false);
//     const [popupMessage, setPopupMessage] = useState<string | null>(null);
//     const [popupType, setPopupType] = useState<"success" | "error">("success");

//     // OTP states
//     const [showOtpPopup, setShowOtpPopup] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [isVerifying, setIsVerifying] = useState(false);
//     const [otpError, setOtpError] = useState("");

//     // Signup pending
//     const [isSignupPending, setIsSignupPending] = useState(false);
//     const [tempUid, setTempUid] = useState<string | null>(null);
//     const [tempSignupData, setTempSignupData] = useState<{
//         email: string;
//         username: string;
//         password: string;
//     } | null>(null);

//     // popup auto-hide
//     useEffect(() => {
//         if (popupMessage) {
//             const t = setTimeout(() => setPopupMessage(null), 4000);
//             return () => clearTimeout(t);
//         }
//     }, [popupMessage]);

//     useEffect(() => {
//         if (user && !isSignupPending) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, onLoginSuccess, router, isSignupPending]);

//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
//     };

//     // ---------- LOGIN ----------
//     const handleEmailLogin = async () => {
//         if (!email || !password) return showPopup("Please enter email and password", "error");
//         setIsLoggingIn(true);
//         try {
//             await signInWithEmailAndPassword(auth, email, password);
//             if (rememberMe) localStorage.setItem("rememberEmail", email);
//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//         } catch (err: any) {
//             showPopup(err?.message || "Login failed", "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ---------- SIGNUP (REQUEST OTP) ----------
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }

//         setIsLoggingIn(true);
//         setIsSignupPending(true);

//         try {
//             const temp = uuidv4();
//             setTempSignupData({ email, username, password });
//             setTempUid(temp);

//             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                 email,
//                 name: username,
//                 uid: temp,
//             });

//             if (otpResponse?.data?.success) {
//                 showPopup("OTP sent to your email!", "success");
//                 setShowOtpPopup(true);
//             } else {
//                 setIsSignupPending(false);
//                 setTempUid(null);
//                 setTempSignupData(null);
//                 throw new Error(otpResponse?.data?.error || "Failed to send OTP");
//             }
//         } catch (err: any) {
//             setIsSignupPending(false);
//             setTempUid(null);
//             setTempSignupData(null);
//             showPopup(err?.message || "Signup failed", "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ---------- VERIFY OTP ----------
//     const handleVerifyOtp = async () => {
//         setOtpError("");
//         if (!otp.trim()) return showPopup("Enter your OTP", "error");
//         if (!tempUid || !tempSignupData) return showPopup("Session expired, please retry signup", "error");

//         setIsVerifying(true);
//         try {
//             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//                 email: tempSignupData.email,
//                 uid: tempUid,
//                 otp: otp.trim(),
//             });

//             if (res?.data?.success) {
//                 try {
//                     const userCredential = await createUserWithEmailAndPassword(auth, tempSignupData.email, tempSignupData.password);
//                     const createdUid = userCredential.user.uid;

//                     await setDoc(doc(db, "users", createdUid), {
//                         email: tempSignupData.email,
//                         username: tempSignupData.username,
//                         verified: true,
//                         verifiedAt: new Date().toISOString(),
//                         createdAt: new Date().toISOString(),
//                     });

//                     showPopup("Email verified & account created!", "success");
//                     setShowOtpPopup(false);
//                     setIsSignupPending(false);
//                     setOtp("");
//                     setTempUid(null);
//                     setTempSignupData(null);
//                     onLoginSuccess?.();
//                     router.push("/");
//                 } catch (createErr: any) {
//                     console.error("Firebase create user error:", createErr);
//                     setIsSignupPending(false);
//                     showPopup(createErr?.message || "Account creation failed after OTP", "error");
//                 }
//             } else {
//                 setOtpError("❌ Invalid OTP, please try again.");
//                 showPopup(res?.data?.error || "Invalid OTP", "error");
//             }
//         } catch (err: any) {
//             console.error("Verification Error:", err);
//             setOtpError("❌ Invalid OTP enter. Please try again.");
//             showPopup(err?.response?.data?.error || err?.message || "Verification failed", "error");
//         } finally {
//             setIsVerifying(false);
//         }
//     };

//     // ---------- SOCIAL ----------
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         setIsSignupPending(true);
//         try {
//             const provider = new GoogleAuthProvider();
//             provider.setCustomParameters({ prompt: "select_account" });
//             const result = await signInWithPopup(auth, provider);
//             const u = result.user;
//             const name = u.displayName || "Guest";
//             const emailAddr = u.email;
//             const uid = u.uid;

//             if (uid) {
//                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
//             }

//             if (emailAddr) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email: emailAddr,
//                     name,
//                     uid,
//                 });

//                 setTempUid(uid);
//                 setTempSignupData({ email: emailAddr, username: name, password: "" });
//                 setShowOtpPopup(true);
//                 showPopup("OTP sent to your email!", "success");
//             } else {
//                 showPopup("Could not get email from Google", "error");
//                 setIsSignupPending(false);
//             }
//         } catch (err: any) {
//             console.error(err);
//             showPopup(err?.message || "Social login failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     const handleFacebookLogin = async () => {
//         setIsLoggingIn(true);
//         setIsSignupPending(true);
//         try {
//             const provider = new FacebookAuthProvider();
//             const result = await signInWithPopup(auth, provider);
//             const u = result.user;
//             const name = u.displayName || "Guest";
//             const emailAddr = u.email;
//             const uid = u.uid;

//             if (uid) {
//                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
//             }

//             if (emailAddr) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email: emailAddr,
//                     name,
//                     uid,
//                 });

//                 setTempUid(uid);
//                 setTempSignupData({ email: emailAddr, username: name, password: "" });
//                 setShowOtpPopup(true);
//                 showPopup("OTP sent to your email!", "success");
//             } else {
//                 showPopup("Could not get email from Facebook", "error");
//                 setIsSignupPending(false);
//             }
//         } catch (err: any) {
//             console.error(err);
//             showPopup(err?.message || "Social login failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ---------- Forgot password ----------
//     const handleForgotPassword = async () => {
//         if (!email) return showPopup("Enter your email to reset password", "error");
//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err?.message || "Reset failed", "error");
//         }
//     };

//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };

//     // UI color tokens (brown theme B: medium brown + cream)
//     const primaryBrown = "rgb(123 75 42)"; // #7b4b2a
//     const creamBg = "rgb(248 244 239)"; // #f8f4ef
//     const borderCream = "rgb(230 216 195)"; // #e6d8c3

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(0deg,#fff,#fcf8f5)] px-4 py-8">
//             <div
//                 className={`relative w-full max-w-4xl h-[560px] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-700`}
//                 style={{ border: `1px solid ${borderCream}` }}
//             >
//                 {/* Floating popup messages */}
//                 {popupMessage && (
//                     <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40">
//                         <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />
//                     </div>
//                 )}

//                 {/* Container with sliding panels */}
//                 <div className="hidden sm:flex absolute inset-0">
//                     {/* Sign In / Sign Up panels (50% each) */}
//                     <div
//                         className={`w-1/2 p-10 flex items-center justify-center transition-all duration-700 ${isLogin ? "translate-x-0 opacity-100 z-20" : "-translate-x-full opacity-0 z-10"
//                             }`}
//                     >
//                         <div className="w-full max-w-md">
//                             <h2 className="text-3xl font-bold text-[${primaryBrown}] text-[#7b4b2a]">Welcome Back to Ghotul!</h2>
//                             <p className="mt-3 text-sm text-gray-600">Your peaceful getaway awaits. Login to continue your stays, bookings, and exclusive offers.</p>

//                             <div className="mt-6 space-y-4">
//                                 <div className="flex gap-3">
//                                     <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Login with Google">
//                                         <FaGoogle /> Google
//                                     </button>
//                                     <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Login with Facebook">
//                                         <FaFacebook /> Facebook
//                                     </button>
//                                 </div>

//                                 <div className="flex items-center gap-3">
//                                     <hr className="flex-1 border border-[rgb(230,216,195)]" />
//                                     <span className="text-xs text-gray-500">or use account</span>
//                                     <hr className="flex-1 border border-[rgb(230,216,195)]" />
//                                 </div>

//                                 <input
//                                     type="email"
//                                     placeholder="Email"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                     className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
//                                 />

//                                 <div className="relative">
//                                     <input
//                                         type={showPassword ? "text" : "password"}
//                                         placeholder="Password"
//                                         value={password}
//                                         onChange={(e) => setPassword(e.target.value)}
//                                         className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
//                                     />
//                                     <button
//                                         onClick={() => setShowPassword(!showPassword)}
//                                         type="button"
//                                         className="absolute right-3 top-3 text-[rgb(123,75,42)]"
//                                     >
//                                         {showPassword ? "Hide" : "Show"}
//                                     </button>
//                                 </div>

//                                 <div className="flex items-center justify-between text-sm">
//                                     <label className="flex items-center gap-2 text-gray-700">
//                                         <input
//                                             type="checkbox"
//                                             checked={rememberMe}
//                                             onChange={(e) => setRememberMe(e.target.checked)}
//                                             className="accent-[rgb(123,75,42)]"
//                                         />
//                                         Remember me
//                                     </label>
//                                     <button onClick={handleForgotPassword} className="text-[rgb(123,75,42)] underline">
//                                         Forgot?
//                                     </button>
//                                 </div>

//                                 <button
//                                     onClick={handleEmailLogin}
//                                     disabled={isLoggingIn}
//                                     style={{ backgroundColor: primaryBrown }}
//                                     className="w-full text-white py-3 rounded-full font-semibold hover:opacity-90 transition"
//                                 >
//                                     {isLoggingIn ? "Processing..." : "Sign In"}
//                                 </button>

//                                 <div className="text-center mt-2">
//                                     <button
//                                         onClick={() => setIsLogin(false)}
//                                         className="text-[rgb(123,75,42)] font-medium hover:underline"
//                                     >
//                                         Do not have an account? Sign Up
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Sign Up panel */}
//                     <div
//                         className={`w-1/2 p-10 flex items-center justify-center transition-all duration-700 ${!isLogin ? "translate-x-0 opacity-100 z-20" : "translate-x-full opacity-0 z-10"
//                             }`}
//                     >
//                         <div className="w-full max-w-md">
//                             <h2 className="text-3xl font-bold text-[#7b4b2a]">Welcome to Ghotul Stays!</h2>
//                             <p className="mt-3 text-sm text-gray-600">Experience comfort, warmth, and a home away from home. Create your account and start your journey with us today.</p>

//                             <div className="mt-6 space-y-4">
//                                 <div className="flex gap-3">
//                                     <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Sign up with Google">
//                                         <FaGoogle /> Google
//                                     </button>
//                                     <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Sign up with Facebook">
//                                         <FaFacebook /> Facebook
//                                     </button>
//                                 </div>

//                                 <div className="flex items-center gap-3">
//                                     <hr className="flex-1 border border-[rgb(230,216,195)]" />
//                                     <span className="text-xs text-gray-500">or use your email for registration</span>
//                                     <hr className="flex-1 border border-[rgb(230,216,195)]" />
//                                 </div>

//                                 <input
//                                     type="text"
//                                     placeholder="Full name"
//                                     value={username}
//                                     onChange={(e) => setUsername(e.target.value)}
//                                     className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
//                                 />

//                                 <input
//                                     type="email"
//                                     placeholder="Email address"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                     className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
//                                 />

//                                 <div>
//                                     <input
//                                         type="password"
//                                         placeholder="Password"
//                                         value={password}
//                                         onChange={(e) => setPassword(e.target.value)}
//                                         className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
//                                     />
//                                     <p className="text-sm mt-2">
//                                         Password strength:{" "}
//                                         <span className={`${getPasswordStrength(password) === "Weak" ? "text-red-500" : getPasswordStrength(password) === "Medium" ? "text-yellow-500" : "text-green-600"} font-medium`}>
//                                             {getPasswordStrength(password)}
//                                         </span>
//                                     </p>
//                                 </div>

//                                 <button
//                                     onClick={handleEmailSignup}
//                                     disabled={isLoggingIn}
//                                     style={{ backgroundColor: primaryBrown }}
//                                     className="w-full text-white py-3 rounded-full font-semibold hover:opacity-90 transition"
//                                 >
//                                     {isLoggingIn ? "Processing..." : "Create Account"}
//                                 </button>

//                                 <div className="text-center mt-2">
//                                     <button onClick={() => setIsLogin(true)} className="text-[rgb(123,75,42)] font-medium hover:underline">
//                                         Already have an account? Sign In
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Overlay decorative side (center-right, big warm brown gradient) */}
//                     <div
//                         className={`absolute left-1/2 top-0 w-1/2 h-full transition-transform duration-700 ${isLogin ? "translate-x-0" : "-translate-x-full"}`}
//                         aria-hidden
//                     >
//                         <div
//                             className="h-full w-full bg-gradient-to-r from-[rgb(123,75,42)] to-[rgb(91,54,31)] text-white flex flex-col items-center justify-center px-8"
//                             style={{ transform: isLogin ? "translateX(0)" : "translateX(0)" }}
//                         >
//                             {/* overlay panels adapt to which side is active */}
//                             <motion.div
//                                 key={isLogin ? "left-overlay" : "right-overlay"}
//                                 initial={{ opacity: 0, x: 30 }}
//                                 animate={{ opacity: 1, x: 0 }}
//                                 transition={{ duration: 0.5 }}
//                                 className="text-center max-w-[320px]"
//                             >
//                                 {isLogin ? (
//                                     <>
//                                         <h3 className="text-2xl font-bold">Hello, Friend!</h3>
//                                         <p className="mt-3 text-sm">Join Ghotul Stays to discover curated homestays and exclusive offers.</p>
//                                         <button
//                                             onClick={() => setIsLogin(false)}
//                                             className="mt-6 border border-white rounded-full px-6 py-2 font-semibold bg-transparent hover:opacity-90"
//                                         >
//                                             Sign Up
//                                         </button>
//                                     </>
//                                 ) : (
//                                     <>
//                                         <h3 className="text-2xl font-bold">Welcome Back!</h3>
//                                         <p className="mt-3 text-sm">Login to manage bookings, view past stays and get member deals.</p>
//                                         <button
//                                             onClick={() => setIsLogin(true)}
//                                             className="mt-6 border border-white rounded-full px-6 py-2 font-semibold bg-transparent hover:opacity-90"
//                                         >
//                                             Sign In
//                                         </button>
//                                     </>
//                                 )}
//                             </motion.div>
//                         </div>
//                     </div>
//                 </div>
//                 {/* 🔥 MOBILE VERSION (stacked layout, no slider) */}
//                 <div className="sm:hidden w-full h-full overflow-y-auto p-6">

//                     {isLogin ? (
//                         <>
//                             {/* MOBILE LOGIN FORM */}
//                             <h2 className="text-2xl font-bold text-[#7b4b2a]">Welcome Back to Ghotul!</h2>
//                             <p className="mt-2 text-sm text-gray-600">
//                                 Your peaceful getaway awaits. Login to continue your stays, bookings & offers.
//                             </p>

//                             {/* Social */}
//                             <div className="flex gap-3 mt-5">
//                                 <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
//                                     <FaGoogle /> Google
//                                 </button>
//                                 <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
//                                     <FaFacebook /> Facebook
//                                 </button>
//                             </div>

//                             <div className="flex items-center gap-3 my-4">
//                                 <hr className="flex-1 border border-[#e6d8c3]" />
//                                 <span className="text-xs text-gray-500">or use account</span>
//                                 <hr className="flex-1 border border-[#e6d8c3]" />
//                             </div>

//                             <input
//                                 type="email"
//                                 placeholder="Email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3"
//                             />

//                             <div className="relative mt-3">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     placeholder="Password"
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3"
//                                 />
//                                 <button className="absolute right-3 top-3 text-[#7b4b2a]" onClick={() => setShowPassword(!showPassword)}>
//                                     {showPassword ? "Hide" : "Show"}
//                                 </button>
//                             </div>

//                             <div className="flex justify-between items-center text-sm mt-3">
//                                 <label className="flex gap-2 items-center">
//                                     <input
//                                         type="checkbox"
//                                         checked={rememberMe}
//                                         onChange={(e) => setRememberMe(e.target.checked)}
//                                         className="accent-[#7b4b2a]"
//                                     />
//                                     Remember me
//                                 </label>

//                                 <button onClick={handleForgotPassword} className="text-[#7b4b2a] underline">
//                                     Forgot?
//                                 </button>
//                             </div>

//                             <button
//                                 onClick={handleEmailLogin}
//                                 className="w-full bg-[#7b4b2a] text-white py-3 rounded-full font-semibold mt-5"
//                             >
//                                 {isLoggingIn ? "Processing..." : "Sign In"}
//                             </button>

//                             <button onClick={() => setIsLogin(false)} className="mt-4 mx-auto text-[#7b4b2a]  block text-center">
//                                 Do not have an account? Sign Up
//                             </button>
//                         </>
//                     ) : (
//                         <>
//                             {/* MOBILE SIGNUP FORM */}
//                             <h2 className="text-2xl font-bold text-[#7b4b2a]">Create Your Ghotul Account</h2>
//                             <p className="mt-2 text-sm text-gray-600">
//                                 Experience warmth & comfort. Join our Ghotul family today.
//                             </p>

//                             <div className="flex gap-3 mt-5">
//                                 <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
//                                     <FaGoogle /> Google
//                                 </button>
//                                 <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
//                                     <FaFacebook /> Facebook
//                                 </button>
//                             </div>

//                             <div className="flex items-center gap-3 my-4">
//                                 <hr className="flex-1 border border-[#e6d8c3]" />
//                                 <span className="text-xs text-gray-500">or use email</span>
//                                 <hr className="flex-1 border border-[#e6d8c3]" />
//                             </div>

//                             <input
//                                 type="text"
//                                 placeholder="Full name"
//                                 value={username}
//                                 onChange={(e) => setUsername(e.target.value)}
//                                 className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3"
//                             />

//                             <input
//                                 type="email"
//                                 placeholder="Email address"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3 mt-3"
//                             />

//                             <input
//                                 type="password"
//                                 placeholder="Password"
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                                 className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3 mt-3"
//                             />

//                             <p className="text-sm mt-1 mb-4">
//                                 Strength:
//                                 <span className="font-semibold ml-1">{getPasswordStrength(password)}</span>
//                             </p>

//                             <button
//                                 onClick={handleEmailSignup}
//                                 className="w-full bg-[#7b4b2a] text-white py-3 rounded-full font-semibold mt-1"
//                             >
//                                 {isLoggingIn ? "Processing..." : "Create Account"}
//                             </button>

//                             <button onClick={() => setIsLogin(true)} className="mt-4 mx-auto text-[#7b4b2a]  block text-center">
//                                 Already have an account? Sign In
//                             </button>
//                         </>
//                     )}

//                 </div>


//                 {/* OTP modal inside the component (centered card) */}
//                 {showOtpPopup && (
//                     <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
//                         <div className="pointer-events-auto bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-md text-center">
//                             <h2 className="text-xl font-bold mb-2 text-[#333]">Verify Your Email</h2>
//                             <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to {tempSignupData?.email || "your email"}.</p>

//                             <input
//                                 type="text"
//                                 value={otp}
//                                 maxLength={6}
//                                 onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
//                                 onKeyDown={(e) => {
//                                     if (e.key === "Enter") handleVerifyOtp();
//                                 }}
//                                 className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-[rgb(123,75,42)] outline-none"
//                                 placeholder="------"
//                             />

//                             {otpError && <p className="text-red-500 text-sm mt-3">{otpError}</p>}

//                             <div className="flex justify-center gap-3 mt-5">
//                                 <button onClick={handleVerifyOtp} disabled={isVerifying} style={{ backgroundColor: primaryBrown }} className="text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
//                                     {isVerifying ? "Verifying..." : "Verify OTP"}
//                                 </button>
//                                 <button
//                                     onClick={() => {
//                                         setShowOtpPopup(false);
//                                         setIsSignupPending(false);
//                                         setOtp("");
//                                         setOtpError("");
//                                         setTempUid(null);
//                                         setTempSignupData(null);
//                                         showPopup("Signup cancelled. OTP not verified.", "error");
//                                     }}
//                                     className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
//                                 >
//                                     Cancel
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>


//         </div>
//     );
// }























// LoginPageGhotul.tsx
"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { auth, db } from "@/firebase/client";
import { useAuth } from "@/authContext";
import axios from "axios";
import {
    signInWithPopup,
    sendPasswordResetEmail,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    FacebookAuthProvider,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import Popup from "../Navbar/Popup";
import { v4 as uuidv4 } from "uuid";
import { motion } from "framer-motion";

interface LoginPageProps {
    onLoginSuccess?: () => void;
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function LoginPageGhotul({ onLoginSuccess }: LoginPageProps) {
    const { user } = useAuth();
    const router = useRouter();

    // UI state (isLogin true => show login left panel active)
    const [isLogin, setIsLogin] = useState(true);

    // auth states (preserved original logic)
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [popupMessage, setPopupMessage] = useState<string | null>(null);
    const [popupType, setPopupType] = useState<"success" | "error">("success");

    // OTP states
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const [otp, setOtp] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);
    const [otpError, setOtpError] = useState("");

    // Signup pending
    const [isSignupPending, setIsSignupPending] = useState(false);
    const [tempUid, setTempUid] = useState<string | null>(null);
    const [tempSignupData, setTempSignupData] = useState<{
        email: string;
        username: string;
        password: string;
    } | null>(null);

    // popup auto-hide
    useEffect(() => {
        if (popupMessage) {
            const t = setTimeout(() => setPopupMessage(null), 4000);
            return () => clearTimeout(t);
        }
    }, [popupMessage]);

    useEffect(() => {
        if (user && !isSignupPending) {
            onLoginSuccess?.();
            router.push("/");
        }
    }, [user, onLoginSuccess, router, isSignupPending]);

    const showPopup = (msg: string, type: "success" | "error") => {
        setPopupMessage(msg);
        setPopupType(type);
    };

    // ---------- LOGIN ----------
    const handleEmailLogin = async () => {
        if (!email || !password) return showPopup("Please enter email and password", "error");
        setIsLoggingIn(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            if (rememberMe) localStorage.setItem("rememberEmail", email);
            showPopup("Login successful!", "success");
            onLoginSuccess?.();
        } catch (err: any) {
            showPopup(err?.message || "Login failed", "error");
        } finally {
            setIsLoggingIn(false);
        }
    };

    // ---------- SIGNUP (REQUEST OTP) ----------
    const handleEmailSignup = async () => {
        if (!email.trim() || !username.trim() || !password.trim()) {
            return showPopup("Please fill all fields", "error");
        }

        setIsLoggingIn(true);
        setIsSignupPending(true);

        try {
            const temp = uuidv4();
            setTempSignupData({ email, username, password });
            setTempUid(temp);

            const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
                email,
                name: username,
                uid: temp,
            });

            if (otpResponse?.data?.success) {
                showPopup("OTP sent to your email!", "success");
                setShowOtpPopup(true);
            } else {
                setIsSignupPending(false);
                setTempUid(null);
                setTempSignupData(null);
                throw new Error(otpResponse?.data?.error || "Failed to send OTP");
            }
        } catch (err: any) {
            setIsSignupPending(false);
            setTempUid(null);
            setTempSignupData(null);
            showPopup(err?.message || "Signup failed", "error");
        } finally {
            setIsLoggingIn(false);
        }
    };

    // ---------- VERIFY OTP ----------
    const handleVerifyOtp = async () => {
        setOtpError("");
        if (!otp.trim()) return showPopup("Enter your OTP", "error");
        if (!tempUid || !tempSignupData) return showPopup("Session expired, please retry signup", "error");

        setIsVerifying(true);
        try {
            const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
                email: tempSignupData.email,
                uid: tempUid,
                otp: otp.trim(),
            });

            if (res?.data?.success) {
                try {
                    const userCredential = await createUserWithEmailAndPassword(auth, tempSignupData.email, tempSignupData.password);
                    const createdUid = userCredential.user.uid;

                    await setDoc(doc(db, "users", createdUid), {
                        email: tempSignupData.email,
                        username: tempSignupData.username,
                        verified: true,
                        verifiedAt: new Date().toISOString(),
                        createdAt: new Date().toISOString(),
                    });

                    showPopup("Email verified & account created!", "success");
                    setShowOtpPopup(false);
                    setIsSignupPending(false);
                    setOtp("");
                    setTempUid(null);
                    setTempSignupData(null);
                    onLoginSuccess?.();
                    router.push("/");
                } catch (createErr: any) {
                    console.error("Firebase create user error:", createErr);
                    setIsSignupPending(false);
                    showPopup(createErr?.message || "Account creation failed after OTP", "error");
                }
            } else {
                setOtpError("❌ Invalid OTP, please try again.");
                showPopup(res?.data?.error || "Invalid OTP", "error");
            }
        } catch (err: any) {
            console.error("Verification Error:", err);
            setOtpError("❌ Invalid OTP enter. Please try again.");
            showPopup(err?.response?.data?.error || err?.message || "Verification failed", "error");
        } finally {
            setIsVerifying(false);
        }
    };

    // ---------- SOCIAL ----------
    const handleGoogleLogin = async () => {
        setIsLoggingIn(true);
        setIsSignupPending(true);
        try {
            const provider = new GoogleAuthProvider();
            provider.setCustomParameters({ prompt: "select_account" });
            const result = await signInWithPopup(auth, provider);
            const u = result.user;
            const name = u.displayName || "Guest";
            const emailAddr = u.email;
            const uid = u.uid;

            if (uid) {
                await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
            }

            if (emailAddr) {
                await axios.post(`${baseUrl}/api/email/sendOtp`, {
                    email: emailAddr,
                    name,
                    uid,
                });

                setTempUid(uid);
                setTempSignupData({ email: emailAddr, username: name, password: "" });
                setShowOtpPopup(true);
                showPopup("OTP sent to your email!", "success");
            } else {
                showPopup("Could not get email from Google", "error");
                setIsSignupPending(false);
            }
        } catch (err: any) {
            console.error(err);
            showPopup(err?.message || "Social login failed", "error");
            setIsSignupPending(false);
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handleFacebookLogin = async () => {
        setIsLoggingIn(true);
        setIsSignupPending(true);
        try {
            const provider = new FacebookAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const u = result.user;
            const name = u.displayName || "Guest";
            const emailAddr = u.email;
            const uid = u.uid;

            if (uid) {
                await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
            }

            if (emailAddr) {
                await axios.post(`${baseUrl}/api/email/sendOtp`, {
                    email: emailAddr,
                    name,
                    uid,
                });

                setTempUid(uid);
                setTempSignupData({ email: emailAddr, username: name, password: "" });
                setShowOtpPopup(true);
                showPopup("OTP sent to your email!", "success");
            } else {
                showPopup("Could not get email from Facebook", "error");
                setIsSignupPending(false);
            }
        } catch (err: any) {
            console.error(err);
            showPopup(err?.message || "Social login failed", "error");
            setIsSignupPending(false);
        } finally {
            setIsLoggingIn(false);
        }
    };

    // ---------- Forgot password ----------
    const handleForgotPassword = async () => {
        if (!email) return showPopup("Enter your email to reset password", "error");
        try {
            await sendPasswordResetEmail(auth, email);
            showPopup("Password reset email sent!", "success");
        } catch (err: any) {
            showPopup(err?.message || "Reset failed", "error");
        }
    };

    const getPasswordStrength = (pwd: string) => {
        if (pwd.length < 6) return "Weak";
        if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
        return "Medium";
    };

    // UI color tokens (brown theme B: medium brown + cream)
    const primaryBrown = "rgb(123 75 42)"; // #7b4b2a
    const creamBg = "rgb(248 244 239)"; // #f8f4ef
    const borderCream = "rgb(230 216 195)"; // #e6d8c3

    return (
        <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(0deg,#fff,#fcf8f5)] px-4 py-8">
            <div
                className={`relative w-full max-w-4xl h-[560px] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-700`}
                style={{ border: `1px solid ${borderCream}` }}
            >
                {/* Floating popup messages */}
                {popupMessage && (
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40">
                        <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />
                    </div>
                )}

                {/* Container with sliding panels */}
                <div className="hidden sm:flex absolute inset-0">
                    {/* Sign In / Sign Up panels (50% each) */}
                    <div
                        className={`w-1/2 p-10 flex items-center justify-center transition-all duration-700 ${isLogin ? "translate-x-0 opacity-100 z-20" : "-translate-x-full opacity-0 z-10"
                            }`}
                    >
                        <div className="w-full max-w-md">
                            <h2 className="text-3xl font-bold text-[${primaryBrown}] text-[#7b4b2a]">Welcome Back to Ghotul!</h2>
                            <p className="mt-3 text-sm text-gray-600">Your peaceful getaway awaits. Login to continue your stays, bookings, and exclusive offers.</p>

                            <div className="mt-6 space-y-4">
                                <div className="flex gap-3">
                                    <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Login with Google">
                                        <FaGoogle /> Google
                                    </button>
                                    <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Login with Facebook">
                                        <FaFacebook /> Facebook
                                    </button>
                                </div>

                                <div className="flex items-center gap-3">
                                    <hr className="flex-1 border border-[rgb(230,216,195)]" />
                                    <span className="text-xs text-gray-500">or use account</span>
                                    <hr className="flex-1 border border-[rgb(230,216,195)]" />
                                </div>

                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
                                />

                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
                                    />
                                    <button
                                        onClick={() => setShowPassword(!showPassword)}
                                        type="button"
                                        className="absolute right-3 top-3 text-[rgb(123,75,42)]"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 text-gray-700">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="accent-[rgb(123,75,42)]"
                                        />
                                        Remember me
                                    </label>
                                    <button onClick={handleForgotPassword} className="text-[rgb(123,75,42)] underline">
                                        Forgot?
                                    </button>
                                </div>

                                <button
                                    onClick={handleEmailLogin}
                                    disabled={isLoggingIn}
                                    style={{ backgroundColor: primaryBrown }}
                                    className="w-full text-white py-3 rounded-full font-semibold hover:opacity-90 transition"
                                >
                                    {isLoggingIn ? "Processing..." : "Sign In"}
                                </button>

                                <div className="text-center mt-2">
                                    <button
                                        onClick={() => setIsLogin(false)}
                                        className="text-[rgb(123,75,42)] font-medium hover:underline"
                                    >
                                        Do not have an account? Sign Up
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sign Up panel */}
                    <div
                        className={`w-1/2 p-10 flex items-center justify-center transition-all duration-700 ${!isLogin ? "translate-x-0 opacity-100 z-20" : "translate-x-full opacity-0 z-10"
                            }`}
                    >
                        <div className="w-full max-w-md">
                            <h2 className="text-3xl font-bold text-[#7b4b2a]">Welcome to Ghotul Stays!</h2>
                            <p className="mt-3 text-sm text-gray-600">Experience comfort, warmth, and a home away from home. Create your account and start your journey with us today.</p>

                            <div className="mt-6 space-y-4">
                                <div className="flex gap-3">
                                    <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Sign up with Google">
                                        <FaGoogle /> Google
                                    </button>
                                    <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[rgb(252,250,247)] hover:bg-[rgb(245,240,235)]" title="Sign up with Facebook">
                                        <FaFacebook /> Facebook
                                    </button>
                                </div>

                                <div className="flex items-center gap-3">
                                    <hr className="flex-1 border border-[rgb(230,216,195)]" />
                                    <span className="text-xs text-gray-500">or use your email for registration</span>
                                    <hr className="flex-1 border border-[rgb(230,216,195)]" />
                                </div>

                                <input
                                    type="text"
                                    placeholder="Full name"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
                                />

                                <input
                                    type="email"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
                                />

                                <div>
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-[rgb(250,248,246)] border border-[rgb(230,216,195)] rounded-lg px-4 py-3 outline-none"
                                    />
                                    <p className="text-sm mt-2">
                                        Password strength:{" "}
                                        <span className={`${getPasswordStrength(password) === "Weak" ? "text-red-500" : getPasswordStrength(password) === "Medium" ? "text-yellow-500" : "text-green-600"} font-medium`}>
                                            {getPasswordStrength(password)}
                                        </span>
                                    </p>
                                </div>

                                <button
                                    onClick={handleEmailSignup}
                                    disabled={isLoggingIn}
                                    style={{ backgroundColor: primaryBrown }}
                                    className="w-full text-white py-3 rounded-full font-semibold hover:opacity-90 transition"
                                >
                                    {isLoggingIn ? "Processing..." : "Create Account"}
                                </button>

                                <div className="text-center mt-2">
                                    <button onClick={() => setIsLogin(true)} className="text-[rgb(123,75,42)] font-medium hover:underline">
                                        Already have an account? Sign In
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Overlay decorative side (center-right, big warm brown gradient) */}
                    <div
                        className={`absolute left-1/2 top-0 w-1/2 h-full transition-transform duration-700 ${isLogin ? "translate-x-0" : "-translate-x-full"}`}
                        aria-hidden
                    >
                        <div
                            className="h-full w-full bg-gradient-to-r from-[rgb(123,75,42)] to-[rgb(91,54,31)] text-white flex flex-col items-center justify-center px-8"
                            style={{ transform: isLogin ? "translateX(0)" : "translateX(0)" }}
                        >
                            {/* overlay panels adapt to which side is active */}
                            <motion.div
                                key={isLogin ? "left-overlay" : "right-overlay"}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                className="text-center max-w-[320px]"
                            >
                                {isLogin ? (
                                    <>
                                        <h3 className="text-2xl font-bold">Hello, Friend!</h3>
                                        <p className="mt-3 text-sm">Join Ghotul Stays to discover curated homestays and exclusive offers.</p>
                                        <button
                                            onClick={() => setIsLogin(false)}
                                            className="mt-6 border border-white rounded-full px-6 py-2 font-semibold bg-transparent hover:opacity-90"
                                        >
                                            Sign Up
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <h3 className="text-2xl font-bold">Welcome Back!</h3>
                                        <p className="mt-3 text-sm">Login to manage bookings, view past stays and get member deals.</p>
                                        <button
                                            onClick={() => setIsLogin(true)}
                                            className="mt-6 border border-white rounded-full px-6 py-2 font-semibold bg-transparent hover:opacity-90"
                                        >
                                            Sign In
                                        </button>
                                    </>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
                {/* 🔥 MOBILE VERSION (stacked layout, no slider) */}
                <div className="sm:hidden w-full h-full overflow-y-auto p-6">

                    {isLogin ? (
                        <>
                            {/* MOBILE LOGIN FORM */}
                            <h2 className="text-2xl font-bold text-[#7b4b2a]">Welcome Back to Ghotul!</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                Your peaceful getaway awaits. Login to continue your stays, bookings & offers.
                            </p>

                            {/* Social */}
                            <div className="flex gap-3 mt-5">
                                <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
                                    <FaGoogle /> Google
                                </button>
                                <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
                                    <FaFacebook /> Facebook
                                </button>
                            </div>

                            <div className="flex items-center gap-3 my-4">
                                <hr className="flex-1 border border-[#e6d8c3]" />
                                <span className="text-xs text-gray-500">or use account</span>
                                <hr className="flex-1 border border-[#e6d8c3]" />
                            </div>

                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3"
                            />

                            <div className="relative mt-3">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3"
                                />
                                <button className="absolute right-3 top-3 text-[#7b4b2a]" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            <div className="flex justify-between items-center text-sm mt-3">
                                <label className="flex gap-2 items-center">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="accent-[#7b4b2a]"
                                    />
                                    Remember me
                                </label>

                                <button onClick={handleForgotPassword} className="text-[#7b4b2a] underline">
                                    Forgot?
                                </button>
                            </div>

                            <button
                                onClick={handleEmailLogin}
                                className="w-full bg-[#7b4b2a] text-white py-3 rounded-full font-semibold mt-5"
                            >
                                {isLoggingIn ? "Processing..." : "Sign In"}
                            </button>

                            <button onClick={() => setIsLogin(false)} className="mt-4 mx-auto text-[#7b4b2a]  block text-center">
                                Do not have an account? Sign Up
                            </button>
                        </>
                    ) : (
                        <>
                            {/* MOBILE SIGNUP FORM */}
                            <h2 className="text-2xl font-bold text-[#7b4b2a]">Create Your Ghotul Account</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                Experience warmth & comfort. Join our Ghotul family today.
                            </p>

                            <div className="flex gap-3 mt-5">
                                <button onClick={handleGoogleLogin} className="flex-1 flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
                                    <FaGoogle /> Google
                                </button>
                                <button onClick={handleFacebookLogin} className="flex items-center justify-center gap-2 border rounded-lg px-3 py-2 bg-[#fcfaf7]">
                                    <FaFacebook /> Facebook
                                </button>
                            </div>

                            <div className="flex items-center gap-3 my-4">
                                <hr className="flex-1 border border-[#e6d8c3]" />
                                <span className="text-xs text-gray-500">or use email</span>
                                <hr className="flex-1 border border-[#e6d8c3]" />
                            </div>

                            <input
                                type="text"
                                placeholder="Full name"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3"
                            />

                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3 mt-3"
                            />

                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#fcf8f5] border border-[#e6d8c3] rounded-lg px-4 py-3 mt-3"
                            />

                            <p className="text-sm mt-1 mb-4">
                                Strength:
                                <span className="font-semibold ml-1">{getPasswordStrength(password)}</span>
                            </p>

                            <button
                                onClick={handleEmailSignup}
                                className="w-full bg-[#7b4b2a] text-white py-3 rounded-full font-semibold mt-1"
                            >
                                {isLoggingIn ? "Processing..." : "Create Account"}
                            </button>

                            <button onClick={() => setIsLogin(true)} className="mt-4 mx-auto text-[#7b4b2a]  block text-center">
                                Already have an account? Sign In
                            </button>
                        </>
                    )}

                </div>


                {/* OTP modal inside the component (centered card) */}
                {showOtpPopup && (
                    <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
                        <div className="pointer-events-auto bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-md text-center">
                            <h2 className="text-xl font-bold mb-2 text-[#333]">Verify Your Email</h2>
                            <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to {tempSignupData?.email || "your email"}.</p>

                            <input
                                type="text"
                                value={otp}
                                maxLength={6}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") handleVerifyOtp();
                                }}
                                className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-[rgb(123,75,42)] outline-none"
                                placeholder="------"
                            />

                            {otpError && <p className="text-red-500 text-sm mt-3">{otpError}</p>}

                            <div className="flex justify-center gap-3 mt-5">
                                <button onClick={handleVerifyOtp} disabled={isVerifying} style={{ backgroundColor: primaryBrown }} className="text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
                                    {isVerifying ? "Verifying..." : "Verify OTP"}
                                </button>
                                <button
                                    onClick={() => {
                                        setShowOtpPopup(false);
                                        setIsSignupPending(false);
                                        setOtp("");
                                        setOtpError("");
                                        setTempUid(null);
                                        setTempSignupData(null);
                                        showPopup("Signup cancelled. OTP not verified.", "error");
                                    }}
                                    className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>


        </div>
    );
}
