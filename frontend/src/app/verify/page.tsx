/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
// /* eslint-disable @next/next/no-html-link-for-pages */
// "use client";

// import { useSearchParams } from "next/navigation";
// import { motion } from "framer-motion";

// export default function VerifyPage() {
//     const searchParams = useSearchParams();
//     const token = searchParams.get("token");

//     return (
//         <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] p-4 sm:p-6 md:p-10">
//             <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, ease: "easeOut" }}
//                 className="bg-white/90 backdrop-blur-lg shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 max-w-md w-full text-center"
//             >
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#A34717] mb-4">
//                     Ghotul Homestays
//                 </h1>

//                 {token ? (
//                     <>
//                         <h2 className="text-xl sm:text-2xl font-semibold text-green-600 mb-3">
//                             ✅ Email Verified Successfully!
//                         </h2>
//                         <p className="text-gray-700 text-sm sm:text-base md:text-lg break-words">
//                             Your verification token:
//                         </p>
//                         <div className="mt-3 px-3 py-2 bg-green-100 text-green-700 text-xs sm:text-sm rounded-md break-words">
//                             {token}
//                         </div>
//                         <p className="mt-6 text-gray-500 text-xs sm:text-sm">
//                             You can now safely close this page or return to the home page.
//                         </p>
//                         <a
//                             href="/"
//                             className="inline-block mt-6 bg-[#A34717] hover:bg-[#8d3d12] text-white text-sm sm:text-base font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-md"
//                         >
//                             Go to Homepage
//                         </a>
//                     </>
//                 ) : (
//                     <>
//                         <h2 className="text-xl sm:text-2xl font-semibold text-red-600 mb-3">
//                             ❌ Invalid or Missing Token
//                         </h2>
//                         <p className="text-gray-600 text-sm sm:text-base mb-6">
//                             The verification link may have expired or is incorrect. Please try again.
//                         </p>
//                         <a
//                             href="/"
//                             className="inline-block bg-[#A34717] hover:bg-[#8d3d12] text-white text-sm sm:text-base font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-md"
//                         >
//                             Return Home
//                         </a>
//                     </>
//                 )}
//             </motion.div>
//         </div>
//     );
// }








// "use client";

// import { useEffect, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import { motion } from "framer-motion";

// export default function VerifyPage() {
//     const searchParams = useSearchParams();
//     const token = searchParams.get("token");
//     const [status, setStatus] = useState("Verifying your email...");
//     const [verified, setVerified] = useState<boolean | null>(null);

//     useEffect(() => {
//         if (!token) {
//             setStatus("❌ Invalid or missing token in the URL.");
//             setVerified(false);
//             return;
//         }

//         // Call backend API to verify token
//         fetch(`/api/sendVarificationEmail?token=${token}`)
//             .then((res) => res.json())
//             .then((data) => {
//                 if (data.success) {
//                     setStatus("✅ Email verified successfully!");
//                     setVerified(true);
//                 } else {
//                     setStatus("❌ Invalid or expired verification link.");
//                     setVerified(false);
//                 }
//             })
//             .catch(() => {
//                 setStatus("⚠️ Verification failed due to a network error.");
//                 setVerified(false);
//             });
//     }, [token]);

//     return (
//         <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] p-6">
//             <motion.div
//                 initial={{ opacity: 0, y: 40 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, ease: "easeOut" }}
//                 className="bg-white/90 backdrop-blur-lg shadow-xl rounded-2xl p-8 max-w-md w-full text-center"
//             >
//                 <img
//                     src="/Images/ghotul-logo.png"
//                     alt="Ghotul Logo"
//                     className="w-20 mx-auto mb-4"
//                 />

//                 <h1 className="text-2xl sm:text-3xl font-bold text-[#A34717] mb-4">
//                     Email Verification
//                 </h1>

//                 <p
//                     className={`text-lg sm:text-xl font-medium ${verified === null
//                             ? "text-gray-600"
//                             : verified
//                                 ? "text-green-600"
//                                 : "text-red-600"
//                         }`}
//                 >
//                     {status}
//                 </p>

//                 {verified && (
//                     <a
//                         href="/"
//                         className="mt-8 inline-block bg-[#A34717] hover:bg-[#8d3d12] text-white text-base font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-md"
//                     >
//                         Go to Homepage
//                     </a>
//                 )}

//                 {verified === false && (
//                     <a
//                         href="/"
//                         className="mt-8 inline-block bg-gray-500 hover:bg-gray-600 text-white text-base font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-md"
//                     >
//                         Return Home
//                     </a>
//                 )}
//             </motion.div>

//             <footer className="mt-8 text-center text-sm text-gray-500">
//                 © {new Date().getFullYear()} Ghotul Homestays. All rights reserved.
//             </footer>
//         </div>
//     );
// }






// "use client";

// import { useEffect, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import { motion } from "framer-motion";

// export default function VerifyPage() {
//     const searchParams = useSearchParams();
//     const token = searchParams.get("token");
//     const [status, setStatus] = useState("Verifying your email...");
//     const [verified, setVerified] = useState<boolean | null>(null);
// const baseUrl =process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
//     useEffect(() => {
//         if (!token) {
//             setStatus("❌ Invalid or missing token in the URL.");
//             setVerified(false);
//             return;
//         }

//         // ✅ Call backend API to verify token (mock validation for now)
//         fetch(`${baseUrl}/api/verifyEmail?token=${token}`)
//             .then((res) => res.json())
//             .then((data) => {
//                 if (data.success) {
//                     setStatus("✅ Email verified successfully!");
//                     setVerified(true);
//                 } else {
//                     setStatus("❌ Invalid or expired verification link.");
//                     setVerified(false);
//                 }
//             })
//             .catch(() => {
//                 setStatus("⚠️ Verification failed due to a network error.");
//                 setVerified(false);
//             });
//     }, [token]);

//     return (
//         <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] p-6">
//             <motion.div
//                 initial={{ opacity: 0, y: 40 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, ease: "easeOut" }}
//                 className="bg-white/90 backdrop-blur-lg shadow-xl rounded-2xl p-8 max-w-md w-full text-center"
//             >
//                 <img
//                     src="/Images/ghotul-logo.png"
//                     alt="Ghotul Logo"
//                     className="w-20 mx-auto mb-4"
//                 />
//                 <h1 className="text-2xl sm:text-3xl font-bold text-[#A34717] mb-4">
//                     Email Verification
//                 </h1>
//                 <p
//                     className={`text-lg sm:text-xl font-medium ${verified === null
//                             ? "text-gray-600"
//                             : verified
//                                 ? "text-green-600"
//                                 : "text-red-600"
//                         }`}
//                 >
//                     {status}
//                 </p>

//                 {verified && (
//                     <a
//                         href="/"
//                         className="mt-8 inline-block bg-[#A34717] hover:bg-[#8d3d12] text-white text-base font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-md"
//                     >
//                         Go to Homepage
//                     </a>
//                 )}
//                 {verified === false && (
//                     <a
//                         href="/"
//                         className="mt-8 inline-block bg-gray-500 hover:bg-gray-600 text-white text-base font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-md"
//                     >
//                         Return Home
//                     </a>
//                 )}
//             </motion.div>

//             <footer className="mt-8 text-center text-sm text-gray-500">
//                 © {new Date().getFullYear()} Ghotul Homestays. All rights reserved.
//             </footer>
//         </div>
//     );
// }















"use client";
import { useEffect, useState } from "react";

export default function VerifyPage() {
    const [message, setMessage] = useState("Verifying...");
    const [done, setDone] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

        if (!token) {
            setMessage("Invalid verification link.");
            setDone(true);
            return;
        }

        fetch(`${baseUrl}/api/email/verifyEmail?token=${token}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setMessage("✅ Email verified successfully! You can now log in.");
                } else {
                    setMessage("❌ Invalid or expired verification link.");
                }
                setDone(true);
            })
            .catch(() => {
                setMessage("⚠️ Verification failed due to a network error.");
                setDone(true);
            });
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <h2 className="text-xl font-semibold mb-3">{message}</h2>
            {done && (
                <a href="/login" className="text-blue-500 underline mt-2">
                    Go to Login
                </a>
            )}
        </div>
    );
}
