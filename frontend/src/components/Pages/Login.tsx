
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
// import { doc, setDoc, updateDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";
// import { v4 as uuidv4 } from "uuid";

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

//     // OTP states
//     const [showOtpPopup, setShowOtpPopup] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [isVerifying, setIsVerifying] = useState(false);

//     // controls redirect while signup pending
//     const [isSignupPending, setIsSignupPending] = useState(false);

//     // temp data stored until OTP verified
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

//     // Prevent immediate redirect if signup is pending (so user stays to verify)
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
//             // Auth listener / effect will redirect if allowed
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
//             // Generate a temporary UID for pending user record on backend
//             const temp = uuidv4();

//             // Save temp signup data locally until OTP verification
//             setTempSignupData({
//                 email,
//                 username,
//                 password,
//             });
//             setTempUid(temp);

//             // Ask backend to send OTP
//             const otpResponse = await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                 email,
//                 name: username,
//                 uid: temp,
//             });

//             if (otpResponse?.data?.success) {
//                 showPopup("OTP sent to your email!", "success");
//                 setShowOtpPopup(true);
//             } else {
//                 // rollback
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
//         if (!otp.trim()) return showPopup("Enter your OTP", "error");
//         if (!tempUid || !tempSignupData) return showPopup("Session expired, please retry signup", "error");

//         setIsVerifying(true);
//         try {
//             // 1) verify OTP with backend
//             const res = await axios.post(`${baseUrl}/api/email/verifyOtp`, {
//                 email: tempSignupData.email,
//                 uid: tempUid,
//                 otp: otp.trim(),
//             });

//             if (res?.data?.success) {
//                 // 2) OTP OK → create the Firebase user now
//                 // (if by any chance the user already exists, this will throw, handle gracefully)
//                 try {
//                     const userCredential = await createUserWithEmailAndPassword(auth, tempSignupData.email, tempSignupData.password);
//                     const createdUid = userCredential.user.uid;

//                     // Write final verified user doc to Firestore
//                     await setDoc(doc(db, "users", createdUid), {
//                         email: tempSignupData.email,
//                         username: tempSignupData.username,
//                         verified: true,
//                         verifiedAt: new Date().toISOString(),
//                         createdAt: new Date().toISOString(),
//                     });

//                     // success UX
//                     showPopup("Email verified & account created!", "success");

//                     // cleanup local temp state and close popup
//                     setShowOtpPopup(false);
//                     setIsSignupPending(false);
//                     setOtp("");
//                     setTempUid(null);
//                     setTempSignupData(null);

//                     onLoginSuccess?.();
//                     router.push("/");
//                 } catch (createErr: any) {
//                     // if firebase account creation failed, surface a helpful message
//                     console.error("Firebase create user error:", createErr);
//                     // rollback signup pending so UI returns to login/join
//                     setIsSignupPending(false);
//                     showPopup(createErr?.message || "Account creation failed after OTP", "error");
//                 }
//             } else {
//                 // backend said OTP invalid/expired ...
//                 showPopup(res?.data?.error || "Invalid OTP", "error");
//             }
//         } catch (err: any) {
//             console.error("Verification Error:", err);
//             showPopup(err?.response?.data?.error || err?.message || "Verification failed. Please try again.", "error");
//         } finally {
//             setIsVerifying(false);
//         }
//     };

//     // ---------- SOCIAL (Google/Facebook) - sends OTP and shows popup (user doc created unverified)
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

//             // Ensure user doc exists as unverified
//             if (uid) {
//                 await setDoc(doc(db, "users", uid), { email: emailAddr, username: name, verified: false, createdAt: new Date().toISOString() }, { merge: true });
//             }

//             if (emailAddr) {
//                 // Use their firebase uid as uid to send OTP
//                 await axios.post(`${baseUrl}/api/email/sendOtp`, {
//                     email: emailAddr,
//                     name,
//                     uid,
//                 });

//                 setTempUid(uid);
//                 setTempSignupData({ email: emailAddr, username: name, password: "" }); // password not used for social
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

//     // ---------- JSX ----------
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

//             {/* OTP popup */}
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
//                             <button onClick={handleVerifyOtp} disabled={isVerifying} className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
//                                 {isVerifying ? "Verifying..." : "Verify OTP"}
//                             </button>
//                             <button onClick={() => {
//                                 // Cancel signup flow — DO NOT create Firebase user
//                                 setShowOtpPopup(false);
//                                 setIsSignupPending(false);
//                                 setOtp("");
//                                 setTempUid(null);
//                                 setTempSignupData(null);
//                                 showPopup("Signup cancelled. OTP not verified.", "error");
//                             }} className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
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
import { doc, setDoc } from "firebase/firestore";
import Popup from "../Navbar/Popup";
import { v4 as uuidv4 } from "uuid";
import { motion, AnimatePresence } from "framer-motion";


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
    const [otpError, setOtpError] = useState(""); // ✅ new state for real-world invalid OTP line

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
        setOtpError(""); // reset old error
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
                // backend OTP invalid → show red line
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

    // ---------- JSX ----------
    return (
        <div className="flex items-center justify-center min-h-[70vh] bg-white px-4">
            {/* <div className="relative w-full max-w-md bg-white rounded-2xl shadow-lg">
               
                <div className="flex w-full">
                    <button onClick={() => setIsLogin(true)} className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Log in</button>
                    <button onClick={() => setIsLogin(false)} className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"}`}>Sign up</button>
                </div>

                {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

            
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
            </div> */}

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="relative w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-brown-200"
            >
                {/* Tabs */}
                <motion.div
                    layout
                    transition={{ type: "spring", duration: 0.5 }}
                    className="flex w-full bg-gray-100"
                >
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsLogin(true)}
                        className={`w-1/2 py-4 font-semibold text-base sm:text-lg transition-all duration-300 ${isLogin
                                ? "bg-gradient-to-r from-brown-700 to-brown-500 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-50"
                            }`}
                    >
                        Log In
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsLogin(false)}
                        className={`w-1/2 py-4 font-semibold text-base sm:text-lg transition-all duration-300 ${!isLogin
                                ? "bg-gradient-to-r from-brown-700 to-brown-500 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-50"
                            }`}
                    >
                        Sign Up
                    </motion.button>
                </motion.div>

                {/* Popup Animation */}
                <AnimatePresence>
                    {popupMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Popup
                                message={popupMessage}
                                type={popupType}
                                onClose={() => setPopupMessage(null)}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Form Animation */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={isLogin ? "login" : "signup"}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="px-6 py-8 space-y-5 sm:space-y-6"
                    >
                        {!isLogin && (
                            <motion.input
                                whileFocus={{ scale: 1.02 }}
                                type="text"
                                placeholder="Full Name"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl p-3 sm:p-4 outline-none focus:ring-2 focus:ring-brown-500 focus:border-brown-500 text-gray-800 text-sm sm:text-base placeholder-gray-400"
                            />
                        )}

                        <motion.input
                            whileFocus={{ scale: 1.02 }}
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl p-3 sm:p-4 outline-none focus:ring-2 focus:ring-brown-500 focus:border-brown-500 text-gray-800 text-sm sm:text-base placeholder-gray-400"
                        />

                        <motion.div className="relative" whileHover={{ scale: 1.01 }}>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl p-3 sm:p-4 outline-none focus:ring-2 focus:ring-brown-500 focus:border-brown-500 text-gray-800 text-sm sm:text-base placeholder-gray-400 pr-12"
                            />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                type="button"
                                className="absolute right-4 top-3.5 sm:top-4 text-gray-500 hover:text-brown-600 transition"
                            >
                                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>
                        </motion.div>

                        {!isLogin && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-xs sm:text-sm text-gray-500"
                            >
                                Password strength:{" "}
                                <span
                                    className={
                                        getPasswordStrength(password) === "Weak"
                                            ? "text-red-500"
                                            : getPasswordStrength(password) === "Medium"
                                                ? "text-yellow-500"
                                                : "text-green-600"
                                    }
                                >
                                    {getPasswordStrength(password)}
                                </span>
                            </motion.p>
                        )}

                        {isLogin && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className="flex justify-between items-center text-xs sm:text-sm"
                            >
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="accent-brown-600"
                                    />
                                    <span className="text-gray-700">Remember me</span>
                                </label>
                                <button
                                    onClick={handleForgotPassword}
                                    className="text-brown-600 hover:underline font-medium"
                                >
                                    Forgot Password?
                                </button>
                            </motion.div>
                        )}

                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.03 }}
                            onClick={isLogin ? handleEmailLogin : handleEmailSignup}
                            disabled={isLoggingIn}
                            className="w-full bg-gradient-to-r from-brown-700 to-brown-500 text-white py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:opacity-90 transition-all disabled:opacity-60"
                        >
                            {isLoggingIn ? "Processing..." : isLogin ? "Log In" : "Create Account"}
                        </motion.button>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-3"
                        >
                            <hr className="flex-1 border-gray-300" />
                            <span className="text-gray-500 text-xs sm:text-sm">or</span>
                            <hr className="flex-1 border-gray-300" />
                        </motion.div>

                        <motion.div
                            className="flex justify-center gap-3 sm:gap-4 flex-wrap"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                onClick={handleGoogleLogin}
                                className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 hover:bg-gray-50 transition text-sm sm:text-base"
                            >
                                <FaGoogle className="text-red-500" /> Google
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                onClick={handleFacebookLogin}
                                className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 hover:bg-gray-50 transition text-sm sm:text-base"
                            >
                                <FaFacebook className="text-blue-600" /> Facebook
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </motion.div>


            {/* ✅ OTP popup with real-world invalid otp paragraph */}
            {showOtpPopup && (
                <div className="fixed inset-0 light-brown-bg bg-opacity-50 flex items-center justify-center z-50">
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

                        {/* ✅ Real-world invalid OTP message */}
                        {otpError && (
                            <p className="text-red-500 text-sm mt-3">{otpError}</p>
                        )}

                        <div className="flex justify-center gap-3 mt-5">
                            <button onClick={handleVerifyOtp} disabled={isVerifying} className="brown-bg text-white px-5 py-2 rounded-lg font-bold hover:opacity-90 transition">
                                {isVerifying ? "Verifying..." : "Verify OTP"}
                            </button>
                            <button
                                onClick={() => {
                                    setShowOtpPopup(false);
                                    setIsSignupPending(false);
                                    setOtp("");
                                    setOtpError(""); // reset error on cancel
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
    );
}





