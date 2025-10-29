







// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
// import { auth, db } from "@/firebase/client";
// import { v4 as uuidv4 } from "uuid";
// import { useAuth } from "../../authContext";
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

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://ghotulstays.com";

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

//     // 🔹 Add these new states near the top (after other useState hooks)
//     const [showOtpPopup, setShowOtpPopup] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [isVerifying, setIsVerifying] = useState(false);

//     // 🔹 Function to handle OTP verification
//     const handleVerifyOtp = async () => {
//         if (!otp.trim()) return showPopup("Enter your OTP", "error");

//         setIsVerifying(true);
//         try {
//             const uid = auth.currentUser?.uid;
//             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//                 email,
//                 uid,
//                 otp,
//             });

//             if (res.data.success) {
//                 showPopup("Email verified successfully!", "success");
//                 setShowOtpPopup(false);
//                 router.push("/");
//             } else {
//                 throw new Error(res.data.error || "Invalid OTP");
//             }
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsVerifying(false);
//         }
//     };


//     // Auto close popup
//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     // Redirect if already logged in
//     useEffect(() => {
//         if (user) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess]);

//     // 🔹 Show popup helper
//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
//     };

//     // 🔹 Email Login
//     const handleEmailLogin = async () => {
//         if (!email || !password) return showPopup("Please enter email and password", "error");

//         setIsLoggingIn(true);
//         try {
//             await signInWithEmailAndPassword(auth, email, password);
//             if (rememberMe) localStorage.setItem("rememberEmail", email);
//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             router.push("/");
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // 🔹 Email Signup
//     // const handleEmailSignup = async () => {
//     //     if (!email.trim() || !username.trim() || !password.trim()) {
//     //         return showPopup("Please fill all fields", "error");
//     //     }

//     //     setIsLoggingIn(true);
//     //     try {
//     //         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//     //         const uid = userCredential.user.uid;
//     //         const token = crypto.randomUUID();

//     //         await setDoc(doc(db, "users", uid), {
//     //             email,
//     //             username,
//     //             verified: false,
//     //             verifyToken: token,
//     //         });

//     //         const res = await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
//     //             email,
//     //             name: username,
//     //             token,
//     //         });

//     //         if (res.data.success) showPopup("Verification email sent!", "success");
//     //         else throw new Error(res.data.error || "Failed to send email.");
//     //     } catch (err: any) {
//     //         showPopup(err.message, "error");
//     //     } finally {
//     //         setIsLoggingIn(false);
//     //     }
//     // };
//     // 🔹 Email Signup with OTP popup flow
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }
//         // console.log("Signup Debug:", { email, username, password });


//         setIsLoggingIn(true);
//         try {
//             const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//             const uid = userCredential.user.uid;
//             // console.log("Firebase UID:", uid);

//             // Step 1: Request backend to send OTP
//             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                 email,
//                 name: username,
//                 uid,
//             });

//             if (otpResponse.data.success) {
//                 showPopup("OTP sent to your email!", "success");
//                 setShowOtpPopup(true); // 🔹 Show OTP popup next
//             } else {
//                 throw new Error(otpResponse.data.error || "Failed to send OTP");
//             }
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // 🔹 Google Login
//     // const handleGoogleLogin = async () => {
//     //     setIsLoggingIn(true);
//     //     try {
//     //         const provider = new GoogleAuthProvider();
//     //         const result = await signInWithPopup(auth, provider);
//     //         const user = result.user;
//     //         const name = user.displayName || "Guest";
//     //         const email = user.email;
//     //         const token = uuidv4();

//     //         if (email) {
//     //             await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
//     //                 email,
//     //                 name,
//     //                 token,
//     //             });
//     //         }

//     //         showPopup("Login successful!", "success");
//     //         onLoginSuccess?.();
//     //         router.push("/");
//     //     } catch (err: any) {
//     //         if (err.code === "auth/popup-closed-by-user")
//     //             showPopup("Popup closed. Please try again.", "error");
//     //         else showPopup(err.message, "error");
//     //     } finally {
//     //         setIsLoggingIn(false);
//     //     }
//     // };
//     // Google Login
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             const provider = new GoogleAuthProvider();
//             provider.setCustomParameters({ prompt: "select_account" }); // Always ask account
//             const result = await signInWithPopup(auth, provider);

//             const user = result.user;
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const token = uuidv4();

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email,
//                     name,
//                     uid: token,
//                 });
//             }
//             // console.log("sending email to", email);

//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             router.push("/");
//         } catch (err: any) {
//             // console.error(err);
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // 🔹 Facebook Login
//     const handleFacebookLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             const provider = new FacebookAuthProvider();
//             const result = await signInWithPopup(auth, provider);
//             const user = result.user;
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const token = uuidv4();

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email,
//                     name,
//                     token,
//                 });
//             }

//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             router.push("/");
//         } catch (err: any) {
//             if (err.code === "auth/popup-closed-by-user")
//                 showPopup("Popup closed. Please try again.", "error");
//             else showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // 🔹 Forgot Password
//     const handleForgotPassword = async () => {
//         if (!email) return showPopup("Enter your email to reset password", "error");

//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         }
//     };

//     // 🔹 Password Strength Checker
//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };

//     return (
//         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
//             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
//                 {/* Tabs */}
//                 <div className="flex w-full">
//                     <button
//                         onClick={() => setIsLogin(true)}
//                         className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
//                             }`}
//                     >
//                         Log in
//                     </button>
//                     <button
//                         onClick={() => setIsLogin(false)}
//                         className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
//                             }`}
//                     >
//                         Sign up
//                     </button>
//                 </div>

//                 {/* Popup */}
//                 {popupMessage && (
//                     <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />
//                 )}

//                 {/* Form */}
//                 <div className="px-6 py-4 space-y-4">
//                     {!isLogin && (
//                         <input
//                             type="text"
//                             placeholder="Username"
//                             value={username}
//                             onChange={(e) => setUsername(e.target.value)}
//                             className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
//                         />
//                     )}

//                     <input
//                         type="email"
//                         placeholder="Email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
//                     />

//                     <div className="relative">
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             placeholder="Password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
//                         />
//                         <button
//                             onClick={() => setShowPassword(!showPassword)}
//                             type="button"
//                             className="absolute right-4 top-3 text-gray-500"
//                         >
//                             {showPassword ? <FaEyeSlash /> : <FaEye />}
//                         </button>
//                     </div>

//                     {!isLogin && (
//                         <p className="text-sm text-gray-500">
//                             Password strength:{" "}
//                             <span
//                                 className={
//                                     getPasswordStrength(password) === "Weak"
//                                         ? "text-red-500"
//                                         : getPasswordStrength(password) === "Medium"
//                                             ? "text-yellow-500"
//                                             : "text-green-600"
//                                 }
//                             >
//                                 {getPasswordStrength(password)}
//                             </span>
//                         </p>
//                     )}

//                     {isLogin && (
//                         <div className="flex justify-between items-center text-sm">
//                             <label className="flex items-center gap-2">
//                                 <input
//                                     type="checkbox"
//                                     checked={rememberMe}
//                                     onChange={(e) => setRememberMe(e.target.checked)}
//                                 />
//                                 Remember me
//                             </label>
//                             <button onClick={handleForgotPassword} className="text-brown-600 hover:underline">
//                                 Forgot Password?
//                             </button>
//                         </div>
//                     )}

//                     <button
//                         onClick={isLogin ? handleEmailLogin : handleEmailSignup}
//                         disabled={isLoggingIn}
//                         className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition"
//                     >
//                         {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
//                     </button>

//                     <div className="flex items-center gap-3">
//                         <hr className="flex-1 border-gray-300" />
//                         <span className="text-gray-500 text-sm">or</span>
//                         <hr className="flex-1 border-gray-300" />
//                     </div>

//                     <div className="flex justify-center gap-4">
//                         <button
//                             onClick={handleGoogleLogin}
//                             className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
//                         >
//                             <FaGoogle className="text-red-500" /> Google
//                         </button>
//                         <button
//                             onClick={handleFacebookLogin}
//                             className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
//                         >
//                             <FaFacebook className="text-blue-600" /> Facebook
//                         </button>
//                     </div>
//                 </div>
//             </div>
//             {/* OTP Verification Popup */}
//             {showOtpPopup && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
//                         <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
//                         <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>
//                         <input
//                             type="text"
//                             maxLength={6}
//                             value={otp}
//                             onChange={(e) => setOtp(e.target.value)}
//                             className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none"
//                             placeholder="------"
//                         />
//                         <div className="flex justify-center gap-3 mt-5">
//                             <button
//                                 onClick={handleVerifyOtp}
//                                 disabled={isVerifying}
//                                 className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition"
//                             >
//                                 {isVerifying ? "Verifying..." : "Verify OTP"}
//                             </button>
//                             <button
//                                 onClick={() => setShowOtpPopup(false)}
//                                 className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//         </div>
//     );
// }








// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
// import { auth, db } from "@/firebase/client";
// import { v4 as uuidv4 } from "uuid";
// import { useAuth } from "../../authContext";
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

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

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

//     // 🔹 New states
//     const [showOtpPopup, setShowOtpPopup] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [isVerifying, setIsVerifying] = useState(false);
//     const [isSignupPending, setIsSignupPending] = useState(false); // ⬅️ prevent redirect

//     // ✅ Popup helper
//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
//     };

//     // Auto close popup
//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 4000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     // ✅ Redirect if already logged in
//     useEffect(() => {
//         if (user && !isSignupPending) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess, isSignupPending]);

//     // ✅ OTP Verify
//     const handleVerifyOtp = async () => {
//         if (!otp.trim()) return showPopup("Enter your OTP", "error");
//         setIsVerifying(true);
//         try {
//             const uid = auth.currentUser?.uid;
//             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//                 email,
//                 uid,
//                 otp,
//             });

//             if (res.data.success) {
//                 showPopup("Email verified successfully!", "success");
//                 setShowOtpPopup(false);
//                 setIsSignupPending(false); // now allow redirect
//                 router.push("/");
//             } else {
//                 throw new Error(res.data.error || "Invalid OTP");
//             }
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsVerifying(false);
//         }
//     };

//     // ✅ Email Login
//     const handleEmailLogin = async () => {
//         if (!email || !password) return showPopup("Please enter email and password", "error");
//         setIsLoggingIn(true);
//         try {
//             await signInWithEmailAndPassword(auth, email, password);
//             if (rememberMe) localStorage.setItem("rememberEmail", email);
//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             // router.push("/");
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ Email Signup with OTP Flow
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }
//         setIsLoggingIn(true);
//         setIsSignupPending(true);
//         try {
//             const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//             const uid = userCredential.user.uid;

//             // Save user temporarily as unverified
//             await setDoc(doc(db, "users", uid), {
//                 email,
//                 username,
//                 verified: false,
//                 createdAt: new Date().toISOString(),
//             });

//             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                 email,
//                 name: username,
//                 uid,
//             });

//             if (otpResponse.data.success) {
//                 showPopup("OTP sent to your email!", "success");
//                 setShowOtpPopup(true);
//             } else {
//                 throw new Error(otpResponse.data.error || "Failed to send OTP");
//             }
//         } catch (err: any) {
//             showPopup(err.message, "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ Google Login
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             const provider = new GoogleAuthProvider();
//             provider.setCustomParameters({ prompt: "select_account" });
//             const result = await signInWithPopup(auth, provider);

//             const user = result.user;
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const uid = user.uid;

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email,
//                     name,
//                     uid,
//                 });
//             }

//             showPopup("OTP sent to your email!", "success");
//             setShowOtpPopup(true);
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ Facebook Login
//     const handleFacebookLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             const provider = new FacebookAuthProvider();
//             const result = await signInWithPopup(auth, provider);
//             const user = result.user;
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const uid = user.uid;

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email,
//                     name,
//                     uid,
//                 });
//             }

//             showPopup("OTP sent to your email!", "success");
//             setShowOtpPopup(true);
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ Forgot Password
//     const handleForgotPassword = async () => {
//         if (!email) return showPopup("Enter your email to reset password", "error");
//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         }
//     };

//     // ✅ Password Strength
//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };

//     return (
//         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
//             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
//                 {/* Tabs */}
//                 <div className="flex w-full">
//                     <button
//                         onClick={() => setIsLogin(true)}
//                         className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
//                             }`}
//                     >
//                         Log in
//                     </button>
//                     <button
//                         onClick={() => setIsLogin(false)}
//                         className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
//                             }`}
//                     >
//                         Sign up
//                     </button>
//                 </div>

//                 {/* Popup */}
//                 {popupMessage && (
//                     <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />
//                 )}

//                 {/* Form */}
//                 <div className="px-6 py-4 space-y-4">
//                     {!isLogin && (
//                         <input
//                             type="text"
//                             placeholder="Username"
//                             value={username}
//                             onChange={(e) => setUsername(e.target.value)}
//                             className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
//                         />
//                     )}

//                     <input
//                         type="email"
//                         placeholder="Email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
//                     />

//                     <div className="relative">
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             placeholder="Password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
//                         />
//                         <button
//                             onClick={() => setShowPassword(!showPassword)}
//                             type="button"
//                             className="absolute right-4 top-3 text-gray-500"
//                         >
//                             {showPassword ? <FaEyeSlash /> : <FaEye />}
//                         </button>
//                     </div>

//                     {!isLogin && (
//                         <p className="text-sm text-gray-500">
//                             Password strength:{" "}
//                             <span
//                                 className={
//                                     getPasswordStrength(password) === "Weak"
//                                         ? "text-red-500"
//                                         : getPasswordStrength(password) === "Medium"
//                                             ? "text-yellow-500"
//                                             : "text-green-600"
//                                 }
//                             >
//                                 {getPasswordStrength(password)}
//                             </span>
//                         </p>
//                     )}

//                     {isLogin && (
//                         <div className="flex justify-between items-center text-sm">
//                             <label className="flex items-center gap-2">
//                                 <input
//                                     type="checkbox"
//                                     checked={rememberMe}
//                                     onChange={(e) => setRememberMe(e.target.checked)}
//                                 />
//                                 Remember me
//                             </label>
//                             <button onClick={handleForgotPassword} className="text-brown-600 hover:underline">
//                                 Forgot Password?
//                             </button>
//                         </div>
//                     )}

//                     <button
//                         onClick={isLogin ? handleEmailLogin : handleEmailSignup}
//                         disabled={isLoggingIn}
//                         className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition"
//                     >
//                         {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
//                     </button>

//                     <div className="flex items-center gap-3">
//                         <hr className="flex-1 border-gray-300" />
//                         <span className="text-gray-500 text-sm">or</span>
//                         <hr className="flex-1 border-gray-300" />
//                     </div>

//                     <div className="flex justify-center gap-4">
//                         <button
//                             onClick={handleGoogleLogin}
//                             className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
//                         >
//                             <FaGoogle className="text-red-500" /> Google
//                         </button>
//                         <button
//                             onClick={handleFacebookLogin}
//                             className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
//                         >
//                             <FaFacebook className="text-blue-600" /> Facebook
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* OTP Verification Popup */}
//             {showOtpPopup && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
//                         <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
//                         <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>
//                         <input
//                             type="text"
//                             maxLength={6}
//                             value={otp}
//                             onChange={(e) => setOtp(e.target.value)}
//                             className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none"
//                             placeholder="------"
//                         />
//                         <div className="flex justify-center gap-3 mt-5">
//                             <button
//                                 onClick={handleVerifyOtp}
//                                 disabled={isVerifying}
//                                 className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition"
//                             >
//                                 {isVerifying ? "Verifying..." : "Verify OTP"}
//                             </button>
//                             <button
//                                 onClick={() => setShowOtpPopup(false)}
//                                 className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }










// "use client";

// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
// import { auth, db } from "@/firebase/client";
// import { v4 as uuidv4 } from "uuid";
// import { useAuth } from "@/authContext"; // adjust path as needed
// import axios from "axios";
// import {
//     signInWithPopup,
//     sendPasswordResetEmail,
//     createUserWithEmailAndPassword,
//     signInWithEmailAndPassword,
//     GoogleAuthProvider,
//     FacebookAuthProvider,
// } from "firebase/auth";
// import { doc, setDoc, updateDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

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

//     // OTP state
//     const [showOtpPopup, setShowOtpPopup] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [isVerifying, setIsVerifying] = useState(false);
//     const [isSignupPending, setIsSignupPending] = useState(false); // prevents auto-redirect
//     const [tempUid, setTempUid] = useState<string | null>(null);


//     useEffect(() => {
//         if (popupMessage) {
//             const t = setTimeout(() => setPopupMessage(null), 4000);
//             return () => clearTimeout(t);
//         }
//     }, [popupMessage]);

//     useEffect(() => {
//         // If a user is logged in and not in pending signup state, redirect
//         if (user && !isSignupPending) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, onLoginSuccess, router, isSignupPending]);

//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
//     };

//     // Email login
//     const handleEmailLogin = async () => {
//         if (!email || !password) return showPopup("Please enter email and password", "error");
//         setIsLoggingIn(true);
//         try {
//             await signInWithEmailAndPassword(auth, email, password);
//             if (rememberMe) localStorage.setItem("rememberEmail", email);
//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             // do not auto-redirect here — auth listener in parent will route if allowed
//         } catch (err: any) {
//             showPopup(err.message || "Login failed", "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // Email signup flow — creates user, saves unverified record, sends OTP, shows OTP popup
//     // const handleEmailSignup = async () => {
//     //     if (!email.trim() || !username.trim() || !password.trim()) {
//     //         return showPopup("Please fill all fields", "error");
//     //     }

//     //     setIsLoggingIn(true);
//     //     setIsSignupPending(true);

//     //     try {
//     //         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//     //         const uid = userCredential.user.uid;

//     //         // Save user as unverified
//     //         await setDoc(doc(db, "users", uid), {
//     //             email,
//     //             username,
//     //             verified: false,
//     //             createdAt: new Date().toISOString(),
//     //         });

//     //         // Request OTP
//     //         const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//     //             email,
//     //             name: username,
//     //             uid,
//     //         });

//     //         if (otpResponse.data.success) {
//     //             showPopup("OTP sent to your email!", "success");
//     //             setShowOtpPopup(true);
//     //         } else {
//     //             throw new Error(otpResponse.data.error || "Failed to send OTP");
//     //         }
//     //     } catch (err: any) {
//     //         showPopup(err.message || "Signup failed", "error");
//     //         setIsSignupPending(false);
//     //     } finally {
//     //         setIsLoggingIn(false);
//     //     }
//     // };

//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }

//         setIsLoggingIn(true);
//         setIsSignupPending(true);

//         try {
//             // Step 1️⃣: Create temporary UID
//             const tempUid = crypto.randomUUID(); // or import { v4 as uuidv4 } from "uuid";

//             // Step 2️⃣: Ask backend to send OTP
//             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                 email,
//                 name: username,
//                 uid: tempUid,
//             });

//             if (otpResponse.data.success) {
//                 showPopup("OTP sent to your email!", "success");
//                 // store tempUid for verify step
//                 setTempUid(tempUid);
//                 setShowOtpPopup(true);
//             } else {
//                 throw new Error(otpResponse.data.error || "Failed to send OTP");
//             }
//         } catch (err: any) {
//             showPopup(err.message || "Signup failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };


//     // verify OTP
//     // const handleVerifyOtp = async () => {
//     //     if (!otp.trim()) return showPopup("Enter your OTP", "error");
//     //     setIsVerifying(true);

//     //     try {
//     //         const uid = auth.currentUser?.uid;
//     //         const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//     //             email,
//     //             uid,
//     //             otp,
//     //         });

//     //         if (res.data.success) {
//     //             // mark user verified in firestore (so navbar renders)
//     //             if (uid) {
//     //                 try {
//     //                     await updateDoc(doc(db, "users", uid), { verified: true, verifiedAt: new Date().toISOString() });
//     //                 } catch (e) {
//     //                     // ignore partial failure; server already considered verified
//     //                     console.warn("Could not update user verified flag locally:", e);
//     //                 }
//     //             }

//     //             showPopup("Verified — welcome!", "success");
//     //             setShowOtpPopup(false);
//     //             setIsSignupPending(false);
//     //             onLoginSuccess?.();
//     //             router.push("/");
//     //         } else {
//     //             throw new Error(res.data.error || "Invalid OTP");
//     //         }
//     //     } catch (err: any) {
//     //         showPopup(err.message || "Verification failed", "error");
//     //     } finally {
//     //         setIsVerifying(false);
//     //     }
//     // };
//     // const handleVerifyOtp = async () => {
//     //     if (!otp.trim()) return showPopup("Enter your OTP", "error");
//     //     if (!tempUid) return showPopup("Session expired, please retry", "error");

//     //     setIsVerifying(true);

//     //     try {
//     //         const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//     //             email,
//     //             uid: tempUid,
//     //             otp,
//     //         });

//     //         if (res.data.success) {
//     //             // Step ✅: OTP verified → Now create Firebase Auth user
//     //             const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//     //             const uid = userCredential.user.uid;

//     //             // Save final verified user in Firestore
//     //             await setDoc(doc(db, "users", uid), {
//     //                 email,
//     //                 username,
//     //                 verified: true,
//     //                 verifiedAt: new Date().toISOString(),
//     //                 createdAt: new Date().toISOString(),
//     //             });

//     //             showPopup("Email verified & account created!", "success");
//     //             setShowOtpPopup(false);
//     //             setIsSignupPending(false);
//     //             onLoginSuccess?.();
//     //             router.push("/");
//     //         } else {
//     //             throw new Error(res.data.error || "Invalid OTP");
//     //         }
//     //     } catch (err: any) {
//     //         showPopup(err.message || "Verification failed", "error");
//     //     } finally {
//     //         setIsVerifying(false);
//     //     }
//     // };
//     const handleVerifyOtp = async () => {
//         if (!otp.trim()) return showPopup("Enter your OTP", "error");
//         if (!tempUid) return showPopup("Session expired, please retry signup", "error");

//         setIsVerifying(true);

//         try {
//             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//                 email,
//                 uid: tempUid,
//                 otp: otp.trim(),
//             });

//             if (res.data.success) {
//                 // ✅ OTP verified on backend → create Firebase user
//                 const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//                 const uid = userCredential.user.uid;

//                 await setDoc(doc(db, "users", uid), {
//                     email,
//                     username,
//                     verified: true,
//                     verifiedAt: new Date().toISOString(),
//                     createdAt: new Date().toISOString(),
//                 });

//                 showPopup("Email verified & account created!", "success");
//                 setShowOtpPopup(false);   // ✅ Close popup
//                 setIsSignupPending(false);
//                 setOtp("");               // ✅ Clear OTP field
//                 onLoginSuccess?.();
//                 router.push("/");
//             } else {
//                 showPopup(res.data.error || "Invalid OTP", "error");
//             }
//         } catch (err: any) {
//             console.error("Verification Error:", err);
//             showPopup("Verification failed. Please try again.", "error");
//         } finally {
//             setIsVerifying(false);
//         }
//     };


//     // Google login (sends OTP to user and shows popup)
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         setIsSignupPending(true); // in case new user logs in via social
//         try {
//             const provider = new GoogleAuthProvider();
//             provider.setCustomParameters({ prompt: "select_account" });
//             const result = await signInWithPopup(auth, provider);
//             const u = result.user;
//             const name = u.displayName || "Guest";
//             const emailAddr = u.email;
//             const uid = u.uid;

//             // Ensure a user doc exists (unverified by default)
//             if (uid) {
//                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
//             }

//             if (emailAddr) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email: emailAddr,
//                     name,
//                     uid,
//                 });
//             }

//             showPopup("OTP sent to your email!", "success");
//             setShowOtpPopup(true);
//         } catch (err: any) {
//             console.error(err);
//             showPopup(err.message || "Social login failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // Facebook login similar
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
//             }

//             showPopup("OTP sent to your email!", "success");
//             setShowOtpPopup(true);
//         } catch (err: any) {
//             showPopup(err.message || "Social login failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     const handleForgotPassword = async () => {
//         if (!email) return showPopup("Enter your email to reset password", "error");
//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err.message || "Reset failed", "error");
//         }
//     };

//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };

//     return (
//         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
//             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
//                 {/* Tabs */}
//                 <div className="flex w-full">
//                     <button onClick={() => setIsLogin(true)} className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Log in</button>
//                     <button onClick={() => setIsLogin(false)} className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Sign up</button>
//                 </div>

//                 {/* Popup */}
//                 {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

//                 {/* Form */}
//                 <div className="px-6 py-4 space-y-4">
//                     {!isLogin && <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />}

//                     <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />

//                     <div className="relative">
//                         <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />
//                         <button onClick={() => setShowPassword(!showPassword)} type="button" className="absolute right-4 top-3 text-gray-500">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
//                     </div>

//                     {!isLogin && (
//                         <p className="text-sm text-gray-500">
//                             Password strength:{" "}
//                             <span className={getPasswordStrength(password) === "Weak" ? "text-red-500" : getPasswordStrength(password) === "Medium" ? "text-yellow-500" : "text-green-600"}>
//                                 {getPasswordStrength(password)}
//                             </span>
//                         </p>
//                     )}

//                     {isLogin && (
//                         <div className="flex justify-between items-center text-sm">
//                             <label className="flex items-center gap-2">
//                                 <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember me
//                             </label>
//                             <button onClick={handleForgotPassword} className="text-brown-600 hover:underline">Forgot Password?</button>
//                         </div>
//                     )}

//                     <button onClick={isLogin ? handleEmailLogin : handleEmailSignup} disabled={isLoggingIn} className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition">
//                         {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
//                     </button>

//                     <div className="flex items-center gap-3">
//                         <hr className="flex-1 border-gray-300" />
//                         <span className="text-gray-500 text-sm">or</span>
//                         <hr className="flex-1 border-gray-300" />
//                     </div>

//                     <div className="flex justify-center gap-4">
//                         <button onClick={handleGoogleLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaGoogle className="text-red-500" /> Google</button>
//                         <button onClick={handleFacebookLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaFacebook className="text-blue-600" /> Facebook</button>
//                     </div>
//                 </div>
//             </div>

//             {/* OTP Verification Popup */}
//             {showOtpPopup && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
//                         <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
//                         <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>
//                         <input type="text" onKeyDown={(e) => { if (e.key === "Enter") handleVerifyOtp(); }}
//                             maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none" placeholder="------" />
//                         <div className="flex justify-center gap-3 mt-5">
//                             <button onClick={handleVerifyOtp} disabled={isVerifying} className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
//                                 {isVerifying ? "Verifying..." : "Verify OTP"}
//                             </button>
//                             <button onClick={() => { setShowOtpPopup(false); setIsSignupPending(false); showPopup("Signup cancelled. OTP not verified.", "error"); }} className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
//                                 Cancel
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }













// "use client";

// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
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

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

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

//     // OTP States
//     const [showOtpPopup, setShowOtpPopup] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [isVerifying, setIsVerifying] = useState(false);
//     const [isSignupPending, setIsSignupPending] = useState(false);
//     const [tempUid, setTempUid] = useState<string | null>(null);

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

//     // ✅ LOGIN
//     const handleEmailLogin = async () => {
//         if (!email || !password) return showPopup("Please enter email and password", "error");
//         setIsLoggingIn(true);
//         try {
//             await signInWithEmailAndPassword(auth, email, password);
//             if (rememberMe) localStorage.setItem("rememberEmail", email);
//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//         } catch (err: any) {
//             showPopup(err.message || "Login failed", "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ SIGNUP + SEND OTP
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }

//         setIsLoggingIn(true);
//         setIsSignupPending(true);

//         try {
//             const tempUid = crypto.randomUUID();

//             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                 email,
//                 name: username,
//                 uid: tempUid,
//             });

//             if (otpResponse.data.success) {
//                 showPopup("OTP sent to your email!", "success");
//                 setTempUid(tempUid);
//                 setShowOtpPopup(true);
//             } else {
//                 throw new Error(otpResponse.data.error || "Failed to send OTP");
//             }
//         } catch (err: any) {
//             showPopup(err.message || "Signup failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ VERIFY OTP (Fixed)
//     const handleVerifyOtp = async () => {
//         if (!otp.trim()) return showPopup("Enter your OTP", "error");
//         if (!tempUid) return showPopup("Session expired, please retry signup", "error");

//         setIsVerifying(true);
//         try {
//             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//                 email,
//                 uid: tempUid,
//                 otp: otp.trim(),
//             });

//             if (res.data.success) {
//                 // ✅ OTP Verified → Create Firebase User
//                 const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//                 const uid = userCredential.user.uid;

//                 await setDoc(doc(db, "users", uid), {
//                     email,
//                     username,
//                     verified: true,
//                     verifiedAt: new Date().toISOString(),
//                     createdAt: new Date().toISOString(),
//                 });

//                 showPopup("Email verified & account created!", "success");

//                 // ✅ Cleanup
//                 setShowOtpPopup(false);
//                 setIsSignupPending(false);
//                 setOtp("");
//                 setTempUid(null);

//                 onLoginSuccess?.();
//                 router.push("/");
//             } else {
//                 showPopup(res.data.error || "Invalid OTP", "error");
//             }
//         } catch (err: any) {
//             console.error("Verification Error:", err);
//             showPopup("Verification failed. Please try again.", "error");
//         } finally {
//             setIsVerifying(false);
//         }
//     };

//     // ✅ Google Login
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
//                 await setDoc(
//                     doc(db, "users", uid),
//                     { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() },
//                     { merge: true }
//                 );
//             }

//             if (emailAddr) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email: emailAddr,
//                     name,
//                     uid,
//                 });
//             }

//             showPopup("OTP sent to your email!", "success");
//             setShowOtpPopup(true);
//         } catch (err: any) {
//             console.error(err);
//             showPopup(err.message || "Social login failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ Facebook Login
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
//                 await setDoc(
//                     doc(db, "users", uid),
//                     { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() },
//                     { merge: true }
//                 );
//             }

//             if (emailAddr) {
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email: emailAddr,
//                     name,
//                     uid,
//                 });
//             }

//             showPopup("OTP sent to your email!", "success");
//             setShowOtpPopup(true);
//         } catch (err: any) {
//             showPopup(err.message || "Social login failed", "error");
//             setIsSignupPending(false);
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // ✅ Forgot Password
//     const handleForgotPassword = async () => {
//         if (!email) return showPopup("Enter your email to reset password", "error");
//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err.message || "Reset failed", "error");
//         }
//     };

//     // ✅ Password Strength
//     const getPasswordStrength = (pwd: string) => {
//         if (pwd.length < 6) return "Weak";
//         if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return "Strong";
//         return "Medium";
//     };

//     return (
//         <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
//             <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
//                 {/* Tabs */}
//                 <div className="flex w-full">
//                     <button onClick={() => setIsLogin(true)} className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Log in</button>
//                     <button onClick={() => setIsLogin(false)} className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Sign up</button>
//                 </div>

//                 {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

//                 {/* Form */}
//                 <div className="px-6 py-4 space-y-4">
//                     {!isLogin && <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />}

//                     <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />

//                     <div className="relative">
//                         <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />
//                         <button onClick={() => setShowPassword(!showPassword)} type="button" className="absolute right-4 top-3 text-gray-500">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
//                     </div>

//                     {!isLogin && (
//                         <p className="text-sm text-gray-500">
//                             Password strength:{" "}
//                             <span className={getPasswordStrength(password) === "Weak" ? "text-red-500" : getPasswordStrength(password) === "Medium" ? "text-yellow-500" : "text-green-600"}>
//                                 {getPasswordStrength(password)}
//                             </span>
//                         </p>
//                     )}

//                     {isLogin && (
//                         <div className="flex justify-between items-center text-sm">
//                             <label className="flex items-center gap-2">
//                                 <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember me
//                             </label>
//                             <button onClick={handleForgotPassword} className="text-brown-600 hover:underline">Forgot Password?</button>
//                         </div>
//                     )}

//                     <button onClick={isLogin ? handleEmailLogin : handleEmailSignup} disabled={isLoggingIn} className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition">
//                         {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
//                     </button>

//                     <div className="flex items-center gap-3">
//                         <hr className="flex-1 border-gray-300" />
//                         <span className="text-gray-500 text-sm">or</span>
//                         <hr className="flex-1 border-gray-300" />
//                     </div>

//                     <div className="flex justify-center gap-4">
//                         <button onClick={handleGoogleLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaGoogle className="text-red-500" /> Google</button>
//                         <button onClick={handleFacebookLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaFacebook className="text-blue-600" /> Facebook</button>
//                     </div>
//                 </div>
//             </div>

//             {/* ✅ OTP Popup (Fixed Enter key & button) */}
//             {showOtpPopup && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
//                         <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
//                         <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>

//                         <input
//                             type="text"
//                             value={otp}
//                             maxLength={6}
//                             onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
//                             onKeyDown={(e) => { if (e.key === "Enter") handleVerifyOtp(); }}
//                             className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none"
//                             placeholder="------"
//                         />

//                         <div className="flex justify-center gap-3 mt-5">
//                             <button
//                                 onClick={handleVerifyOtp}
//                                 disabled={isVerifying}
//                                 className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition"
//                             >
//                                 {isVerifying ? "Verifying..." : "Verify OTP"}
//                             </button>
//                             <button
//                                 onClick={() => {
//                                     setShowOtpPopup(false);
//                                     setIsSignupPending(false);
//                                     setOtp("");
//                                     showPopup("Signup cancelled. OTP not verified.", "error");
//                                 }}
//                                 className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }








"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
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
import { doc, setDoc, updateDoc } from "firebase/firestore";
import Popup from "../Navbar/Popup";
import { v4 as uuidv4 } from "uuid";

interface LoginPageProps {
    onLoginSuccess?: () => void;
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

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

    // OTP states
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const [otp, setOtp] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);

    // controls redirect while signup pending
    const [isSignupPending, setIsSignupPending] = useState(false);

    // temp data stored until OTP verified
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

    // Prevent immediate redirect if signup is pending (so user stays to verify)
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
            // Auth listener / effect will redirect if allowed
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
            // Generate a temporary UID for pending user record on backend
            const temp = uuidv4();

            // Save temp signup data locally until OTP verification
            setTempSignupData({
                email,
                username,
                password,
            });
            setTempUid(temp);

            // Ask backend to send OTP
            const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
                email,
                name: username,
                uid: temp,
            });

            if (otpResponse?.data?.success) {
                showPopup("OTP sent to your email!", "success");
                setShowOtpPopup(true);
            } else {
                // rollback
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
        if (!otp.trim()) return showPopup("Enter your OTP", "error");
        if (!tempUid || !tempSignupData) return showPopup("Session expired, please retry signup", "error");

        setIsVerifying(true);
        try {
            // 1) verify OTP with backend
            const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
                email: tempSignupData.email,
                uid: tempUid,
                otp: otp.trim(),
            });

            if (res?.data?.success) {
                // 2) OTP OK → create the Firebase user now
                // (if by any chance the user already exists, this will throw, handle gracefully)
                try {
                    const userCredential = await createUserWithEmailAndPassword(auth, tempSignupData.email, tempSignupData.password);
                    const createdUid = userCredential.user.uid;

                    // Write final verified user doc to Firestore
                    await setDoc(doc(db, "users", createdUid), {
                        email: tempSignupData.email,
                        username: tempSignupData.username,
                        verified: true,
                        verifiedAt: new Date().toISOString(),
                        createdAt: new Date().toISOString(),
                    });

                    // success UX
                    showPopup("Email verified & account created!", "success");

                    // cleanup local temp state and close popup
                    setShowOtpPopup(false);
                    setIsSignupPending(false);
                    setOtp("");
                    setTempUid(null);
                    setTempSignupData(null);

                    onLoginSuccess?.();
                    router.push("/");
                } catch (createErr: any) {
                    // if firebase account creation failed, surface a helpful message
                    console.error("Firebase create user error:", createErr);
                    // rollback signup pending so UI returns to login/join
                    setIsSignupPending(false);
                    showPopup(createErr?.message || "Account creation failed after OTP", "error");
                }
            } else {
                // backend said OTP invalid/expired ...
                showPopup(res?.data?.error || "Invalid OTP", "error");
            }
        } catch (err: any) {
            console.error("Verification Error:", err);
            showPopup(err?.response?.data?.error || err?.message || "Verification failed. Please try again.", "error");
        } finally {
            setIsVerifying(false);
        }
    };

    // ---------- SOCIAL (Google/Facebook) - sends OTP and shows popup (user doc created unverified)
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

            // Ensure user doc exists as unverified
            if (uid) {
                await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
            }

            if (emailAddr) {
                // Use their firebase uid as uid to send OTP
                await axios.post(`${baseUrl}/api/email/sendOtp`, {
                    email: emailAddr,
                    name,
                    uid,
                });

                setTempUid(uid);
                setTempSignupData({ email: emailAddr, username: name, password: "" }); // password not used for social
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

    // ---------- JSX ----------
    return (
        <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
                {/* Tabs */}
                <div className="flex w-full">
                    <button onClick={() => setIsLogin(true)} className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Log in</button>
                    <button onClick={() => setIsLogin(false)} className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Sign up</button>
                </div>

                {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

                {/* Form */}
                <div className="px-6 py-4 space-y-4">
                    {!isLogin && <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />}

                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />

                    <div className="relative">
                        <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500" />
                        <button onClick={() => setShowPassword(!showPassword)} type="button" className="absolute right-4 top-3 text-gray-500">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
                    </div>

                    {!isLogin && (
                        <p className="text-sm text-gray-500">
                            Password strength:{" "}
                            <span className={getPasswordStrength(password) === "Weak" ? "text-red-500" : getPasswordStrength(password) === "Medium" ? "text-yellow-500" : "text-green-600"}>
                                {getPasswordStrength(password)}
                            </span>
                        </p>
                    )}

                    {isLogin && (
                        <div className="flex justify-between items-center text-sm">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember me
                            </label>
                            <button onClick={handleForgotPassword} className="text-brown-600 hover:underline">Forgot Password?</button>
                        </div>
                    )}

                    <button onClick={isLogin ? handleEmailLogin : handleEmailSignup} disabled={isLoggingIn} className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition">
                        {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
                    </button>

                    <div className="flex items-center gap-3">
                        <hr className="flex-1 border-gray-300" />
                        <span className="text-gray-500 text-sm">or</span>
                        <hr className="flex-1 border-gray-300" />
                    </div>

                    <div className="flex justify-center gap-4">
                        <button onClick={handleGoogleLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaGoogle className="text-red-500" /> Google</button>
                        <button onClick={handleFacebookLogin} className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"><FaFacebook className="text-blue-600" /> Facebook</button>
                    </div>
                </div>
            </div>

            {/* OTP popup */}
            {showOtpPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-sm text-center">
                        <h2 className="text-xl font-bold mb-4 text-gray-800">Verify Your Email</h2>
                        <p className="text-gray-600 mb-3">Enter the 6-digit OTP sent to your email.</p>

                        <input
                            type="text"
                            value={otp}
                            maxLength={6}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                            onKeyDown={(e) => { if (e.key === "Enter") handleVerifyOtp(); }}
                            className="border border-gray-300 w-full rounded-lg text-center py-2 text-lg tracking-widest font-semibold focus:ring-2 focus:ring-brown-500 outline-none"
                            placeholder="------"
                        />

                        <div className="flex justify-center gap-3 mt-5">
                            <button onClick={handleVerifyOtp} disabled={isVerifying} className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
                                {isVerifying ? "Verifying..." : "Verify OTP"}
                            </button>
                            <button onClick={() => {
                                // Cancel signup flow — DO NOT create Firebase user
                                setShowOtpPopup(false);
                                setIsSignupPending(false);
                                setOtp("");
                                setTempUid(null);
                                setTempSignupData(null);
                                showPopup("Signup cancelled. OTP not verified.", "error");
                            }} className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
