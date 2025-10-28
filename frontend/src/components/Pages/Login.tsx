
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





// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState, useEffect, MouseEvent } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook } from "react-icons/fa";
// import { auth, db } from "../../../../backend/src/firebase";
// import { loginWithGoogle, loginWithEmail, handleFacebookLogin } from "../../../../backend/src/firebaseauth";
// import { v4 as uuidv4 } from "uuid";
// import { useAuth } from "../../authContext";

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

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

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
//             const res = await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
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
//             // if (email) {
//             //     const res = await fetch("/api/sendVerificationEmail", {
//             //         method: "POST",
//             //         headers: { "Content-Type": "application/json" },
//             //         body: JSON.stringify({ email, name, token }),
//             //     });

//             //     const data = await res.json();

//             //     if (data.success) {
//             //         console.log("📧 Verification email sent:", data);
//             //         setPopupType("success");
//             //         setPopupMessage("Login successful! Verification email sent.");
//             //     } else {
//             //         console.error("Email send failed:", data.error);
//             //         setPopupType("error");
//             //         setPopupMessage("Login successful, but failed to send email.");
//             //     }
//             // }
//             if (email) {
//                 try {
//                     const res = await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
//                         email: email,      // user.email
//                         name: name,        // user.displayName || "Guest"
//                         token: token,
//                     });

//                     if (res.data.success) {
//                         setPopupType("success");
//                         setPopupMessage("Verification email sent! Please check your inbox.");
//                         onLoginSuccess?.();
//                     } else {
//                         setPopupType("error");
//                         setPopupMessage(res.data.error || "Failed to send verification email.");
//                     }
//                 } catch (err: any) {
//                     setPopupType("error");
//                     setPopupMessage(err.message || "Email sending failed.");
//                 }
//             } else {
//                 setPopupType("error");
//                 setPopupMessage("Email not available for verification.");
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















// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
// import { auth, db } from "@/firebase/client"; // ✅ frontend firebase config
// import { v4 as uuidv4 } from "uuid";
// import { useAuth } from "../../authContext";
// import axios from "axios";
// import {
//     signInWithPopup,
//     sendPasswordResetEmail,
//     createUserWithEmailAndPassword,
//     signInWithEmailAndPassword,
//     User,
//     GoogleAuthProvider,
//     FacebookAuthProvider,
// } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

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

//     // Auto clear popup
//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     // Redirect if logged in
//     useEffect(() => {
//         if (user) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess]);

//     // 🔹 Email Login
//     const handleEmailLogin = async () => {
//         if (!email || !password) {
//             return showPopup("Please enter email and password", "error");
//         }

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

//     // 🔹 Signup
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }

//         setIsLoggingIn(true);
//         try {
//             const userCredential = await createUserWithEmailAndPassword(
//                 auth,
//                 email,
//                 password
//             );
//             const uid = userCredential.user.uid;
//             const token = crypto.randomUUID();

//             await setDoc(doc(db, "users", uid), {
//                 email,
//                 username,
//                 verified: false,
//                 verifyToken: token,
//             });

//             const res = await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
//                 email,
//                 name: username,
//                 token,
//             });

//             if (res.data.success) {
//                 showPopup("Verification email sent!", "success");
//             } else {
//                 throw new Error(res.data.error || "Failed to send email.");
//             }
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // 🔹 Google Login
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             const provider = new GoogleAuthProvider();
//             const result = await signInWithPopup(auth, provider);
//             const user = result.user;
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const token = uuidv4();

//             if (email) {
//                 await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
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
//                 await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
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
//         if (!email) {
//             return showPopup("Enter your email to reset password", "error");
//         }
//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err.message, "error");
//         }
//     };

//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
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
//                     <Popup
//                         message={popupMessage}
//                         type={popupType}
//                         onClose={() => setPopupMessage(null)}
//                     />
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

//                     {/* Remember + Forgot */}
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
//                             <button
//                                 onClick={handleForgotPassword}
//                                 className="text-brown-600 hover:underline"
//                             >
//                                 Forgot Password?
//                             </button>
//                         </div>
//                     )}

//                     {/* Main Button */}
//                     <button
//                         onClick={isLogin ? handleEmailLogin : handleEmailSignup}
//                         disabled={isLoggingIn}
//                         className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition"
//                     >
//                         {isLoggingIn
//                             ? "Processing..."
//                             : isLogin
//                                 ? "Log In"
//                                 : "Create Account"}
//                     </button>

//                     {/* Divider */}
//                     <div className="flex items-center gap-3">
//                         <hr className="flex-1 border-gray-300" />
//                         <span className="text-gray-500 text-sm">or</span>
//                         <hr className="flex-1 border-gray-300" />
//                     </div>

//                     {/* Social Login */}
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
// import { doc, getDoc, setDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// const showPersistentPopup = (message: string, type: string) => {
//     // simple reusable persistent popup
//     const popup = document.createElement("div");
//     popup.textContent = message;
//     popup.style.position = "fixed";
//     popup.style.bottom = "30px";
//     popup.style.left = "50%";
//     popup.style.transform = "translateX(-50%)";
//     popup.style.background = type === "info" ? "#ffa500" : "#ff4444";
//     popup.style.color = "#fff";
//     popup.style.padding = "12px 20px";
//     popup.style.borderRadius = "8px";
//     popup.style.fontSize = "15px";
//     popup.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
//     popup.id = "persistentPopup";
//     document.body.appendChild(popup);
// };

// const closePopup = () => {
//     const popup = document.getElementById("persistentPopup");
//     if (popup) popup.remove();
// };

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

// const handleEmailSignup = async () => {
//     if (!email.trim() || !username.trim() || !password.trim()) {
//         return showPopup("Please fill all fields", "error");
//     }

//     setIsLoggingIn(true);
//     try {
//         const token = crypto.randomUUID();

//         // 🔹 Step 1: Save temporary user record (no Firebase Auth creation yet)
//         await setDoc(doc(db, "users", email), {
//             email,
//             username,
//             verified: false,
//             verifyToken: token,
//         });

//         // 🔹 Step 2: Send verification email via backend
//         const res = await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
//             email,
//             name: username,
//             token,
//         });

//         if (res.data.success) {
//             // ✅ Step 3: Show persistent popup
//             showPersistentPopup(
//                 "Verification link sent! Please check your email.",
//                 "info"
//             );
//         } else {
//             throw new Error(res.data.error || "Failed to send email.");
//         }

//         // ✅ Step 4: Wait until verified
//         const interval = setInterval(async () => {
//             const docRef = await getDoc(doc(db, "users", email));
//             if (docRef.exists() && docRef.data().verified) {
//                 clearInterval(interval);
//                 closePopup();
//                 showPopup("Email verified! You can now log in.", "success");

//                 // ✅ Create Firebase Auth user only after verified
//                 const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//                 const uid = userCredential.user.uid;
//                 await setDoc(doc(db, "users", uid), {
//                     email,
//                     username,
//                     verified: true,
//                 });
//             }
//         }, 5000); // check every 5 sec

//     } catch (err: any) {
//         console.error(err);
//         showPopup(err.message, "error");
//     } finally {
//         setIsLoggingIn(false);
//     }
// };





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
// // Google Login
// const handleGoogleLogin = async () => {
//     setIsLoggingIn(true);
//     try {
//         const provider = new GoogleAuthProvider();
//         provider.setCustomParameters({ prompt: "select_account" }); // Always ask account
//         const result = await signInWithPopup(auth, provider);

//         const user = result.user;
//         const name = user.displayName || "Guest";
//         const email = user.email;
//         const token = uuidv4();

//         if (email) {
//             await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
//                 email,
//                 name,
//                 token,
//             });
//         }

//         showPopup("Login successful!", "success");
//         onLoginSuccess?.();
//         router.push("/");
//     } catch (err: any) {
//         console.error(err);
//         showPopup(err.message, "error");
//     } finally {
//         setIsLoggingIn(false);
//     }
// };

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
//                 await axios.post(`${baseUrl}/api/sendVerificationEmail`, {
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
// import { doc, getDoc, setDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// const showPersistentPopup = (message: string, type: string) => {
//     const popup = document.createElement("div");
//     popup.textContent = message;
//     popup.style.position = "fixed";
//     popup.style.bottom = "30px";
//     popup.style.left = "50%";
//     popup.style.transform = "translateX(-50%)";
//     popup.style.background = type === "info" ? "#ffa500" : "#ff4444";
//     popup.style.color = "#fff";
//     popup.style.padding = "12px 20px";
//     popup.style.borderRadius = "8px";
//     popup.style.fontSize = "15px";
//     popup.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
//     popup.id = "persistentPopup";
//     document.body.appendChild(popup);
// };

// const closePopup = () => {
//     const popup = document.getElementById("persistentPopup");
//     if (popup) popup.remove();
// };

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

//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     useEffect(() => {
//         if (user) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess]);

//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
//     };

//     // 🔹 LOGIN (only for verified users)
//     const handleEmailLogin = async () => {
//         if (!email || !password) return showPopup("Please enter email and password", "error");

//         setIsLoggingIn(true);
//         try {
//             // 🔍 Check Firestore verification first
//             const userDoc = await getDoc(doc(db, "users", email));
//             if (!userDoc.exists() || !userDoc.data().verified) {
//                 return showPopup("Please verify your email before logging in.", "error");
//             }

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

//     // 🔹 SIGNUP (with email verification)
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }

//         setIsLoggingIn(true);
//         try {
//             const token = crypto.randomUUID();

//             // Step 1: Save pending record
//             await setDoc(doc(db, "users", email), {
//                 email,
//                 username,
//                 verified: false,
//                 verifyToken: token,
//             });

//             // Step 2: Send verification email
//             const res = await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
//                 email,
//                 name: username,
//                 token,
//             });

//             if (res.data.success) {
//                 showPersistentPopup("Verification link sent! Check your email.", "info");
//             } else {
//                 throw new Error(res.data.error || "Failed to send email.");
//             }

//             // Step 3: Poll Firestore for verification
//             const interval = setInterval(async () => {
//                 const docRef = await getDoc(doc(db, "users", email));
//                 if (docRef.exists() && docRef.data().verified) {
//                     clearInterval(interval);
//                     closePopup();
//                     showPopup("Email verified! You can now log in.", "success");

//                     // Step 4: Create Firebase Auth user after verification
//                     const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//                     const uid = userCredential.user.uid;
//                     await setDoc(doc(db, "users", uid), {
//                         email,
//                         username,
//                         verified: true,
//                     });
//                 }
//             }, 5000);
//         } catch (err: any) {
//             console.error(err);
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

//     // 🔹 Google Login
//     const handleGoogleLogin = async () => {
//         setIsLoggingIn(true);
//         try {
//             const provider = new GoogleAuthProvider();
//             provider.setCustomParameters({ prompt: "select_account" });
//             const result = await signInWithPopup(auth, provider);

//             const user = result.user;
//             const name = user.displayName || "Guest";
//             const email = user.email;
//             const token = uuidv4();

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
//                     email,
//                     name,
//                     token,
//                 });
//             }

//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             router.push("/");
//         } catch (err: any) {
//             console.error(err);
//             showPopup(err.message, "error");
//         } finally {
//             setIsLoggingIn(false);
//         }
//     };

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
//                 await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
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

//     const handleForgotPassword = async () => {
//         if (!email) return showPopup("Enter your email to reset password", "error");
//         try {
//             await sendPasswordResetEmail(auth, email);
//             showPopup("Password reset email sent!", "success");
//         } catch (err: any) {
//             showPopup(err.message, "error");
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
//     sendEmailVerification,
//     GoogleAuthProvider,
//     FacebookAuthProvider,
// } from "firebase/auth";
// import { doc, getDoc, setDoc } from "firebase/firestore";
// import Popup from "../Navbar/Popup";

// interface LoginPageProps {
//     onLoginSuccess?: () => void;
// }

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// const showPersistentPopup = (message: string, type: string) => {
//     const popup = document.createElement("div");
//     popup.textContent = message;
//     popup.style.position = "fixed";
//     popup.style.bottom = "30px";
//     popup.style.left = "50%";
//     popup.style.transform = "translateX(-50%)";
//     popup.style.background = type === "info" ? "#ffa500" : "#ff4444";
//     popup.style.color = "#fff";
//     popup.style.padding = "12px 20px";
//     popup.style.borderRadius = "8px";
//     popup.style.fontSize = "15px";
//     popup.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
//     popup.id = "persistentPopup";
//     document.body.appendChild(popup);
// };

// const closePopup = () => {
//     const popup = document.getElementById("persistentPopup");
//     if (popup) popup.remove();
// };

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

//     useEffect(() => {
//         if (popupMessage) {
//             const timer = setTimeout(() => setPopupMessage(null), 5000);
//             return () => clearTimeout(timer);
//         }
//     }, [popupMessage]);

//     useEffect(() => {
//         if (user) {
//             onLoginSuccess?.();
//             router.push("/");
//         }
//     }, [user, router, onLoginSuccess]);

//     const showPopup = (msg: string, type: "success" | "error") => {
//         setPopupMessage(msg);
//         setPopupType(type);
//     };

//     // ✅ LOGIN — allow only verified users
//     const handleEmailLogin = async () => {
//         if (!email || !password)
//             return showPopup("Please enter email and password", "error");

//         setIsLoggingIn(true);
//         try {
//             const userDoc = await getDoc(doc(db, "users", email));
//             if (!userDoc.exists() || !userDoc.data().verified) {
//                 return showPopup("Please verify your email before logging in.", "error");
//             }

//             const userCredential = await signInWithEmailAndPassword(auth, email, password);
//             const firebaseUser = userCredential.user;

//             // Firebase verification double-check
//             if (!firebaseUser.emailVerified) {
//                 showPopup("Please verify your email using the link sent to you.", "error");
//                 await auth.signOut();
//                 return;
//             }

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

//     // ✅ SIGNUP — save pending user + Brevo + Firebase verification
//     const handleEmailSignup = async () => {
//         if (!email.trim() || !username.trim() || !password.trim()) {
//             return showPopup("Please fill all fields", "error");
//         }

//         setIsLoggingIn(true);
//         try {
//             const token = crypto.randomUUID();

//             // Step 1: Save Firestore record as unverified
//             await setDoc(doc(db, "users", email), {
//                 email,
//                 username,
//                 verified: false,
//                 verifyToken: token,
//             });

//             // Step 2: Send Brevo verification mail via backend
//             const res = await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
//                 email,
//                 name: username,
//                 token,
//             });

//             if (res.data.success) {
//                 showPersistentPopup("Verification link sent! Check your email.", "info");
//             } else {
//                 throw new Error(res.data.error || "Failed to send verification email.");
//             }

//             // Step 3: Create Firebase Auth user (in disabled login state)
//             // const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//             const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//             const user = userCredential.user;
//             await sendEmailVerification(user);
//             alert("Verification email sent. Please verify before login.");
//             // Immediately logout unverified user
//             await auth.signOut();

//             alert("Verification link sent to your email. Please verify before login.");

//             const firebaseUser = userCredential.user;

//             // Send Firebase’s native verification too (extra layer)
//             await sendEmailVerification(firebaseUser);

//             // Step 4: Poll Firestore until verified
//             const interval = setInterval(async () => {
//                 const docRef = await getDoc(doc(db, "users", email));
//                 if (docRef.exists() && docRef.data().verified) {
//                     clearInterval(interval);
//                     closePopup();
//                     showPopup("✅ Email verified! You can now log in.", "success");

//                     // Update Firestore with uid
//                     const uid = firebaseUser.uid;
//                     await setDoc(doc(db, "users", uid), {
//                         email,
//                         username,
//                         verified: true,
//                     });
//                 }
//             }, 5000);
//         } catch (err: any) {
//             console.error("Signup Error:", err);
//             showPopup(err.message, "error");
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
//             const token = uuidv4();

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
//                     email,
//                     name,
//                     token,
//                 });
//             }

//             showPopup("Login successful!", "success");
//             onLoginSuccess?.();
//             router.push("/");
//         } catch (err: any) {
//             console.error(err);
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
//             const token = uuidv4();

//             if (email) {
//                 await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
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

//                 {popupMessage && (
//                     <Popup
//                         message={popupMessage}
//                         type={popupType}
//                         onClose={() => setPopupMessage(null)}
//                     />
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
//                             <button
//                                 onClick={handleForgotPassword}
//                                 className="text-brown-600 hover:underline"
//                             >
//                                 Forgot Password?
//                             </button>
//                         </div>
//                     )}

//                     <button
//                         onClick={isLogin ? handleEmailLogin : handleEmailSignup}
//                         disabled={isLoggingIn}
//                         className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition"
//                     >
//                         {isLoggingIn
//                             ? "Processing..."
//                             : isLogin
//                                 ? "Log In"
//                                 : "Create Account"}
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
//         </div>
//     );
// }




/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
import { auth, db } from "@/firebase/client";
import { v4 as uuidv4 } from "uuid";
import { useAuth } from "../../authContext";
import axios from "axios";
import {
    signInWithPopup,
    sendPasswordResetEmail,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    FacebookAuthProvider,
    sendEmailVerification,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import Popup from "../Navbar/Popup";

interface LoginPageProps {
    onLoginSuccess?: () => void;
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// 🔹 Simple UI popup (bottom toast)
const showPersistentPopup = (message: string, type: string) => {
    const popup = document.createElement("div");
    popup.textContent = message;
    popup.style.position = "fixed";
    popup.style.bottom = "30px";
    popup.style.left = "50%";
    popup.style.transform = "translateX(-50%)";
    popup.style.background = type === "info" ? "#ffa500" : "#ff4444";
    popup.style.color = "#fff";
    popup.style.padding = "12px 20px";
    popup.style.borderRadius = "8px";
    popup.style.fontSize = "15px";
    popup.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
    popup.id = "persistentPopup";
    document.body.appendChild(popup);
};

const closePopup = () => {
    const popup = document.getElementById("persistentPopup");
    if (popup) popup.remove();
};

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

    useEffect(() => {
        if (popupMessage) {
            const timer = setTimeout(() => setPopupMessage(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [popupMessage]);

    useEffect(() => {
        if (user) {
            onLoginSuccess?.();
            router.push("/");
        }
    }, [user, router, onLoginSuccess]);

    const showPopup = (msg: string, type: "success" | "error") => {
        setPopupMessage(msg);
        setPopupType(type);
    };

    // 🔹 LOGIN — allow only verified users
    const handleEmailLogin = async () => {
        if (!email || !password)
            return showPopup("Please enter email and password", "error");

        setIsLoggingIn(true);
        try {
            const userDoc = await getDoc(doc(db, "users", email));

            if (!userDoc.exists()) {
                showPopup("Account not found. Please sign up first.", "error");
                return;
            }

            const userData = userDoc.data();

            if (!userData.verified) {
                showPopup("Please verify your email before logging in.", "error");
                return;
            }

            // Firebase login after verification
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;

            if (!firebaseUser.emailVerified) {
                showPopup("Email not verified in Firebase yet. Please click verification link.", "error");
                await auth.signOut();
                return;
            }

            if (rememberMe) localStorage.setItem("rememberEmail", email);
            showPopup("Login successful!", "success");
            onLoginSuccess?.();
            router.push("/");
        } catch (err: any) {
            showPopup(err.message, "error");
        } finally {
            setIsLoggingIn(false);
        }
    };

    // 🔹 SIGNUP — Brevo + Firestore verification logic
    const handleEmailSignup = async () => {
        if (!email.trim() || !username.trim() || !password.trim()) {
            return showPopup("Please fill all fields", "error");
        }

        setIsLoggingIn(true);
        try {
            const token = uuidv4();

            // Step 1: Save Firestore record as unverified
            await setDoc(doc(db, "users", email), {
                email,
                username,
                verified: false,
                verifyToken: token,
                createdAt: new Date().toISOString(),
            });

            // Step 2: Send Brevo verification mail via backend
            const res = await axios.post(`${baseUrl}/api/email/sendVerificationEmail`, {
                email,
                name: username,
                token,
            });

            if (res.data.success) {
                showPersistentPopup("Verification link sent! Check your email.", "info");
            } else {
                throw new Error(res.data.error || "Failed to send verification email.");
            }

            // Step 3: Create Firebase Auth user (and disable login until verified)
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;

            // Firebase user also gets email verification link (secondary)
            await sendEmailVerification(firebaseUser);
            await setDoc(doc(db, "users", firebaseUser.uid), {
                email: firebaseUser.email,
                verified: false, // initially false
                createdAt: new Date(),
            });
            alert("Verification email sent! Please check your inbox.");
            await auth.signOut();

            // Step 4: Firestore polling for verification
            const interval = setInterval(async () => {
                const docRef = await getDoc(doc(db, "users", email));
                if (docRef.exists() && docRef.data().verified) {
                    clearInterval(interval);
                    closePopup();
                    showPopup("✅ Email verified! You can now log in.", "success");

                    // Update Firestore record to include UID
                    await updateDoc(doc(db, "users", email), { uid: firebaseUser.uid });
                }
            }, 5000);
        } catch (err: any) {
            console.error("Signup Error:", err);
            showPopup(err.message, "error");
        } finally {
            setIsLoggingIn(false);
        }
    };

    // 🔹 Google Login
    const handleGoogleLogin = async () => {
        setIsLoggingIn(true);
        try {
            const provider = new GoogleAuthProvider();
            provider.setCustomParameters({ prompt: "select_account" });
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            const email = user.email;
            const name = user.displayName || "Guest";
            if (!email) throw new Error("Email not found in Google account");

            const token = uuidv4();
            await setDoc(doc(db, "users", email), {
                email,
                username: name,
                verified: true,
                provider: "google",
                createdAt: new Date().toISOString(),
            });

            showPopup("Google login successful!", "success");
            router.push("/");
        } catch (err: any) {
            showPopup(err.message, "error");
        } finally {
            setIsLoggingIn(false);
        }
    };

    // 🔹 Facebook Login
    const handleFacebookLogin = async () => {
        setIsLoggingIn(true);
        try {
            const provider = new FacebookAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            const email = user.email;
            const name = user.displayName || "Guest";

            if (email) {
                await setDoc(doc(db, "users", email), {
                    email,
                    username: name,
                    verified: true,
                    provider: "facebook",
                    createdAt: new Date().toISOString(),
                });
            }

            showPopup("Facebook login successful!", "success");
            router.push("/");
        } catch (err: any) {
            if (err.code === "auth/popup-closed-by-user")
                showPopup("Popup closed. Please try again.", "error");
            else showPopup(err.message, "error");
        } finally {
            setIsLoggingIn(false);
        }
    };

    // 🔹 Forgot Password
    const handleForgotPassword = async () => {
        if (!email) return showPopup("Enter your email to reset password", "error");
        try {
            await sendPasswordResetEmail(auth, email);
            showPopup("Password reset email sent!", "success");
        } catch (err: any) {
            showPopup(err.message, "error");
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
                {/* Tabs */}
                <div className="flex w-full">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`w-1/2 py-4 font-bold text-lg transition ${isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
                            }`}
                    >
                        Log in
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`w-1/2 py-4 font-bold text-lg transition ${!isLogin ? "brown-bg text-white" : "bg-white text-gray-800"
                            }`}
                    >
                        Sign up
                    </button>
                </div>

                {popupMessage && (
                    <Popup
                        message={popupMessage}
                        type={popupType}
                        onClose={() => setPopupMessage(null)}
                    />
                )}

                {/* Form */}
                <div className="px-6 py-4 space-y-4">
                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
                    />

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-brown-500"
                        />
                        <button
                            onClick={() => setShowPassword(!showPassword)}
                            type="button"
                            className="absolute right-4 top-3 text-gray-500"
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    {!isLogin && (
                        <p className="text-sm text-gray-500">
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
                        </p>
                    )}

                    {isLogin && (
                        <div className="flex justify-between items-center text-sm">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                Remember me
                            </label>
                            <button
                                onClick={handleForgotPassword}
                                className="text-brown-600 hover:underline"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    <button
                        onClick={isLogin ? handleEmailLogin : handleEmailSignup}
                        disabled={isLoggingIn}
                        className="w-full brown-bg text-white py-3 rounded-lg font-bold hover:opacity-90 transition"
                    >
                        {isLoggingIn
                            ? "Processing..."
                            : isLogin
                                ? "Log In"
                                : "Create Account"}
                    </button>

                    <div className="flex items-center gap-3">
                        <hr className="flex-1 border-gray-300" />
                        <span className="text-gray-500 text-sm">or</span>
                        <hr className="flex-1 border-gray-300" />
                    </div>

                    <div className="flex justify-center gap-4">
                        <button
                            onClick={handleGoogleLogin}
                            className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
                        >
                            <FaGoogle className="text-red-500" /> Google
                        </button>
                        <button
                            onClick={handleFacebookLogin}
                            className="flex items-center gap-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
                        >
                            <FaFacebook className="text-blue-600" /> Facebook
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
