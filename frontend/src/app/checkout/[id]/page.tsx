
// /* eslint-disable @next/next/no-img-element */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useRef, useState } from "react";
// import { useParams, useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { CheckCircleIcon, ArrowPathIcon } from "@heroicons/react/24/solid";


// export default function CheckoutPage() {
//     const form = useRef<HTMLFormElement>(null);
//     const params = useParams();
//     const searchParams = useSearchParams();

//     // ✅ Extract parameters from URL
//     const room = {
//         id: params.id,
//         title: searchParams.get("title") || "Deluxe Sea View Room",
//         price: searchParams.get("price") || "120",
//         size: searchParams.get("size") || "35m²",
//         roomDetails:
//             searchParams.get("description") ||
//             "A luxurious room with sea view, balcony, and premium amenities.",
//         nights: searchParams.get("nights") || "1",
//         totalPrice: searchParams.get("totalPrice") || searchParams.get("price"),
//         image: searchParams.get("image") || "/Images/3.jpg",
//     };

//     const checkIn = searchParams.get("checkIn") || "N/A";
//     const checkOut = searchParams.get("checkOut") || "N/A";

//     const [formData, setFormData] = useState({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//     });

//     const [agreed, setAgreed] = useState(false);
//     const [showModal, setShowModal] = useState(false);
//     const [status, setStatus] = useState({ text: "", type: "" });

//     // ✅ Submit Booking Form

//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         if (!agreed) return;

//         setShowModal(true);
//         setStatus({ text: "Booking in progress...", type: "loading" });

//         const data = {
//             ...formData,
//             room,
//             checkIn,
//             checkOut,
//             subId: room.id || null, // optional
//         };

//         try {
//             const res = await fetch("/api/sendBookingEmail", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(data),
//             });

//             const result = await res.json();

//             if (res.ok && result.success) {
//                 setStatus({
//                     text: "Booking confirmation email sent successfully ✅ We will contact you soon.",
//                     type: "success",
//                 });
//                 setFormData({ firstName: "", lastName: "", email: "", phone: "" });
//                 setAgreed(false);
//             } else {
//                 throw new Error(result.message || "Failed to send emails");
//             }
//         } catch (error) {
//             console.error("Booking failed:", error);
//             setStatus({ text: "Failed to send booking email ❌", type: "error" });
//         }
//     };

//     return (
//         <>
//             {/* ✅ Banner Section */}

// <div
//     className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
//     style={{
//         backgroundImage: `url("/Images/Home/Footer/2.png")`,
//     }}
// >
//     {/* Overlay */}
//     <div className="absolute inset-0 bg-black/25"></div>

//     {/* Content */}
//     {/* <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-10 pb-6">

//         <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full">

//             <h1 className="text-lg sm:text-1xl md:text-2xl lg:text-3xl cinzel-text text-white leading-snug">
//                 📬 Confirm You Booking <br /> “Reach out with queries, bookings, or partnership ideas.”
//             </h1>

//             <div className="mt-4 sm:mt-0 ml-auto w-fit px-3 sm:px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-sm sm:text-lg">
//                 <Link href="/" className="text-gray-700 hover:text-black">
//                     Home
//                 </Link>{" "}
//                 &nbsp;/&nbsp;
//                 <span className="brown-text">Booking-Confirmation</span>
//             </div>
//         </div>
//     </div> */}
// </div>

//             {/* ✅ Checkout Section */}
//             <section className="min-h-screen light-brown-bg py-12 px-6 sm:px-10">
//                 <div className="max-w-6xl mx-auto bg-[#fff8f0] rounded-3xl shadow-xl p-6 sm:p-10 flex flex-col lg:flex-row gap-10">
//                     {/* LEFT SIDE: FORM */}
//                     <div className="flex-1">
//                         <h2 className="text-2xl sm:text-3xl font-semibold brown-text mb-8">
//                             Booking Confirmation Form
//                         </h2>

//                         <form ref={form} onSubmit={handleSubmit} className="space-y-6">
//                             {["firstName", "lastName", "email", "phone"].map((field) => (
//                                 <div key={field}>
//                                     <label className="block text-sm font-semibold text-[#5a3c22] mb-2">
//                                         {field.replace(/^\w/, (c) => c.toUpperCase())}
//                                     </label>
//                                     <input
//                                         type={
//                                             field === "email"
//                                                 ? "email"
//                                                 : field === "phone"
//                                                     ? "tel"
//                                                     : "text"
//                                         }
//                                         name={field}
//                                         value={(formData as any)[field]}
//                                         onChange={(e) =>
//                                             setFormData({ ...formData, [field]: e.target.value })
//                                         }
//                                         placeholder={`Enter Your ${field.replace(
//                                             /^\w/,
//                                             (c) => c.toUpperCase()
//                                         )}`}
//                                         className="w-full p-4 bg-[#fffaf4] border border-[#d8c1a6] rounded-xl focus:border-[#b48a60] outline-none"
//                                         required
//                                     />
//                                 </div>
//                             ))}

//                             {/* ✅ Terms & Policy Checkbox */}
//                             <div className="flex items-start gap-3 mt-4">
//                                 <input
//                                     type="checkbox"
//                                     id="agree"
//                                     checked={agreed}
//                                     onChange={(e) => setAgreed(e.target.checked)}
//                                     className="mt-1 w-5 h-5 accent-[#a97648] cursor-pointer"
//                                     required
//                                 />
//                                 <label
//                                     htmlFor="agree"
//                                     className="text-sm text-[#4b3824] leading-snug cursor-pointer"
//                                 >
//                                     I have read and agree to the{" "}
//                                     <Link
//                                         href="/privacy-policy"
//                                         className="text-[#a97648] underline"
//                                         target="_blank"
//                                     >
//                                         Privacy Policy
//                                     </Link>{" "}
//                                     and{" "}
//                                     <Link
//                                         href="/terms"
//                                         className="text-[#a97648] underline"
//                                         target="_blank"
//                                     >
//                                         Terms & Conditions
//                                     </Link>
//                                     .
//                                 </label>
//                             </div>

//                             {/* ✅ Confirm Button */}
//                             <button
//                                 aria-label="confirm booking"
//                                 type="submit"
//                                 disabled={!agreed}
//                                 className={`${agreed
//                                     ? "brown-bg hover:bg-[#a97648] cursor-pointer"
//                                     : "bg-gray-400 cursor-not-allowed"
//                                     } text-white font-semibold py-3 px-6 rounded-full transition-all mt-6 w-full sm:w-auto`}
//                             >
//                                 Confirm Booking
//                             </button>
//                         </form>

//                         {/* ✅ Status Message */}
//                         {showModal && (
//                             <div className="mt-6 flex items-center gap-3">
//                                 {status.type === "loading" ? (
//                                     <ArrowPathIcon className="w-6 h-6 text-blue-500 animate-spin" />
//                                 ) : status.type === "success" ? (
//                                     <CheckCircleIcon className="w-6 h-6 text-green-600" />
//                                 ) : null}

//                                 <p
//                                     className={`font-medium ${status.type === "success"
//                                         ? "text-green-700"
//                                         : status.type === "loading"
//                                             ? "text-blue-700"
//                                             : "text-red-700"
//                                         }`}
//                                 >
//                                     {status.text}
//                                 </p>
//                             </div>
//                         )}
//                     </div>

//                     {/* RIGHT SIDE: BOOKING SUMMARY */}
//                     <div className="w-full lg:w-[400px] bg-white rounded-2xl shadow-lg p-6">
//                         <img
//                             src={room.image}
//                             alt={room.title}
//                             className="rounded-xl w-full h-48 object-cover mb-4"
//                         />

//                         <h3 className="text-lg font-semibold text-[#3e2c19]">{room.title}</h3>
//                         <p className="text-sm text-gray-500 mt-1">{room.roomDetails}</p>

//                         <div className="border-t border-gray-200 my-4"></div>

//                         <div className="text-sm text-gray-600 space-y-1">
//                             <p>
//                                 <span className="font-semibold text-[#5a3c22]">Size:</span>{" "}
//                                 {room.size}
//                             </p>
//                             <p>
//                                 <span className="font-semibold text-[#5a3c22]">Check In:</span>{" "}
//                                 {checkIn}
//                             </p>
//                             <p>
//                                 <span className="font-semibold text-[#5a3c22]">Check Out:</span>{" "}
//                                 {checkOut}
//                             </p>
//                             <p>
//                                 <span className="font-semibold text-[#5a3c22]">Total Nights:</span>{" "}
//                                 {room.nights}
//                             </p>
//                         </div>

//                         <div className="border-t border-gray-200 my-4"></div>

//                         <p className="text-lg font-semibold text-[#3e2c19] flex justify-between">
//                             Total Cost:
//                             <span className="brown-text">₹{room.totalPrice}</span>
//                         </p>
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// }



/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
// import Link from "next/link";
import { CheckCircleIcon, ArrowPathIcon } from "@heroicons/react/24/solid";

export default function CheckoutPage() {
    const form = useRef<HTMLFormElement>(null);
    const params = useParams();
    const searchParams = useSearchParams();
    const image = searchParams.get("images") || "/Images/RoomDetails/Drom6/1.png";


    const room = {
        id: params.id,
        title: searchParams.get("title") || "Deluxe Sea View Room",
        price: searchParams.get("price") || "120",
        size: searchParams.get("size") || "35m²",
        roomDetails:
            searchParams.get("description") ||
            "A luxurious room with sea view, balcony, and premium amenities.",
        nights: searchParams.get("nights") || "1",
        totalPrice: searchParams.get("totalPrice") || searchParams.get("price"),
        // image: searchParams.get("images") || "/Images/RoomDetails/Drom6/1.png",
    };

    const checkIn = searchParams.get("checkIn") || "N/A";
    const checkOut = searchParams.get("checkOut") || "N/A";

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });
    const [agreed, setAgreed] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [status, setStatus] = useState({ text: "", type: "" });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!agreed) return;

        setShowModal(true);
        setStatus({ text: "Booking in progress...", type: "loading" });

        const data = { ...formData, room, checkIn, checkOut, subId: room.id };

        try {
            const res = await fetch("/api/sendBookingEmail", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await res.json();
            console.log("✅ Booking API response:", result);

            if (res.ok && result.success) {
                setStatus({
                    text: "Booking confirmation email sent successfully ✅ We will contact you soon.",
                    type: "success",
                });
                setFormData({ firstName: "", lastName: "", email: "", phone: "" });
                setAgreed(false);
            } else {
                throw new Error(result.message || "Failed to send emails");
            }
        } catch (error) {
            console.error("❌ Booking failed:", error);
            setStatus({ text: "Failed to send booking email ❌", type: "error" });
        }
    };

    return (
        <>
            <div
                className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
                style={{
                    backgroundImage: `url("/Images/slide/2.png")`,
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/25"></div>

                {/* Content */}
                {/* <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-10 pb-6">

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full">

                        <h1 className="text-lg sm:text-1xl md:text-2xl lg:text-3xl cinzel-text text-white leading-snug">
                            📬 Confirm You Booking <br /> “Reach out with queries, bookings, or partnership ideas.”
                        </h1>

                        <div className="mt-4 sm:mt-0 ml-auto w-fit px-3 sm:px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-sm sm:text-lg">
                            <Link href="/" className="text-gray-700 hover:text-black">
                                Home
                            </Link>{" "}
                            &nbsp;/&nbsp;
                            <span className="brown-text">Booking-Confirmation</span>
                        </div>
                    </div>
                </div> */}
            </div>
            <section className="min-h-screen light-brown-bg py-12 px-6 sm:px-10">
                <div className="max-w-6xl mx-auto bg-[#fff8f0] rounded-3xl shadow-xl p-6 sm:p-10 flex flex-col lg:flex-row gap-10">
                    {/* Form */}
                    <div className="flex-1">
                        <h2 className="text-2xl sm:text-3xl font-semibold brown-text mb-8">
                            Booking Confirmation Form
                        </h2>
                        <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                            {["firstName", "lastName", "email", "phone"].map((field) => (
                                <div key={field}>
                                    <label className="block text-sm font-semibold text-[#5a3c22] mb-2">
                                        {field.replace(/^\w/, (c) => c.toUpperCase())}
                                    </label>
                                    <input
                                        type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                                        name={field}
                                        value={(formData as any)[field]}
                                        onChange={(e) =>
                                            setFormData({ ...formData, [field]: e.target.value })
                                        }
                                        placeholder={`Enter Your ${field.replace(/^\w/, (c) => c.toUpperCase())}`}
                                        className="w-full p-4 bg-[#fffaf4] border border-[#d8c1a6] rounded-xl focus:border-[#b48a60] outline-none"
                                        required
                                    />
                                </div>
                            ))}

                            <div className="flex items-start gap-3 mt-4">
                                <input
                                    type="checkbox"
                                    id="agree"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    className="mt-1 w-5 h-5 accent-[#a97648] cursor-pointer"
                                    required
                                />
                                <label htmlFor="agree" className="text-sm text-[#4b3824] leading-snug cursor-pointer">
                                    I agree to the 
                                    
                                    <a
                                        href="https://www.termsfeed.com/live/4af7cfce-fc81-4246-b39f-2ee32bd1e9ce"
                                        className="text-[#a97648] underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Privacy Policy
                                    </a>{" "}
                                    and{" "}
                                    <a
                                        href="https://www.termsfeed.com/live/54c7cb64-3d26-472d-975c-0d086b72e19d"
                                        className="text-[#a97648] underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Terms & Conditions
                                    </a>.

                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={!agreed}
                                className={`${agreed ? "brown-bg hover:bg-[#a97648] cursor-pointer" : "bg-gray-400 cursor-not-allowed"} text-white font-semibold py-3 px-6 rounded-full transition-all mt-6 w-full sm:w-auto`}
                            >
                                Confirm Booking
                            </button>
                        </form>

                        {showModal && (
                            <div className="mt-6 flex items-center gap-3">
                                {status.type === "loading" ? (
                                    <ArrowPathIcon className="w-6 h-6 text-blue-500 animate-spin" />
                                ) : status.type === "success" ? (
                                    <CheckCircleIcon className="w-6 h-6 text-green-600" />
                                ) : null}
                                <p className={`font-medium ${status.type === "success" ? "text-green-700" : status.type === "loading" ? "text-blue-700" : "text-red-700"}`}>
                                    {status.text}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Summary */}
                    <div className="w-full lg:w-[400px] bg-white rounded-2xl shadow-lg p-6">
                        <img src={`/${image}`} alt={room.title} className="rounded-xl w-full h-48 object-cover mb-4" />
                        <h3 className="text-lg font-semibold text-[#3e2c19]">{room.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{room.roomDetails}</p>
                        <div className="border-t border-gray-200 my-4"></div>
                        <div className="text-sm text-gray-600 space-y-1">
                            <p><span className="font-semibold text-[#5a3c22]">Size:</span> {room.size}</p>
                            <p><span className="font-semibold text-[#5a3c22]">Check In:</span> {checkIn}</p>
                            <p><span className="font-semibold text-[#5a3c22]">Check Out:</span> {checkOut}</p>
                            <p><span className="font-semibold text-[#5a3c22]">Total Nights:</span> {room.nights}</p>
                        </div>
                        <div className="border-t border-gray-200 my-4"></div>
                        <p className="text-lg font-semibold text-[#3e2c19] flex justify-between">Total Cost:<span className="brown-text">₹{room.totalPrice}</span></p>
                    </div>
                </div>
            </section>
        </>
    );
}
