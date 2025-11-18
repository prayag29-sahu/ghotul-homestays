/* eslint-disable @typescript-eslint/no-explicit-any */

// /* eslint-disable @next/next/no-img-element */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useRef, useState } from "react";
// import { useParams, useSearchParams } from "next/navigation";
// // import Link from "next/link";
// import { CheckCircleIcon, ArrowPathIcon } from "@heroicons/react/24/solid";
// import Link from "next/link";
// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
// export default function CheckoutPage() {
//     const form = useRef<HTMLFormElement>(null);
//     const params = useParams();
//     const searchParams = useSearchParams();
//     const image = searchParams.get("images") || "/Images/RoomDetails/Drom6/1.png";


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
//         // image: searchParams.get("images") || "/Images/RoomDetails/Drom6/1.png",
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

//     // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     //     e.preventDefault();
//     //     if (!agreed) return;

//     //     setShowModal(true);
//     //     setStatus({ text: "Booking in progress...", type: "loading" });

//     //     const data = { ...formData, room, checkIn, checkOut, subId: room.id };

//     //     try {
//     //         const res = await fetch(`${baseUrl}/api/booking/sendBookingEmails`, {
//     //             method: "POST",
//     //             headers: { "Content-Type": "application/json" },
//     //             body: JSON.stringify(data),
//     //         });


//     //         const result = await res.json();
//     //         console.log("✅ Booking API response:", result);

//     //         if (res.ok && result.success) {
//     //             setStatus({
//     //                 text: "Booking confirmation email sent successfully ✅ We will contact you soon.",
//     //                 type: "success",
//     //             });
//     //             setFormData({ firstName: "", lastName: "", email: "", phone: "" });
//     //             setAgreed(false);
//     //         } else {
//     //             throw new Error(result.message || "Failed to send emails");
//     //         }
//     //     } catch (error) {
//     //         console.error("❌ Booking failed:", error);
//     //         setStatus({ text: "Failed to send booking email ❌", type: "error" });
//     //     }
//     // };
//     // const handlePayment = async () => {
//     //     const amount = Number(room.totalPrice) * 100;

//     //     // 1️⃣ Create Order
//     //     const orderRes = await fetch(`${baseUrl}/api/payment/create-order`, {
//     //         method: "POST",
//     //         headers: { "Content-Type": "application/json" },
//     //         body: JSON.stringify({
//     //             amount,
//     //             currency: "INR",
//     //             receipt: "receipt_" + Date.now(),
//     //         }),
//     //     });

//     //     const order = await orderRes.json();
//     //     if (!order.id) return alert("Order creation failed");
//     //     console.log("Key:", process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);

//     //     // 2️⃣ Razorpay Options
//     //     const options: any = {
//     //         key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//     //         amount: order.amount,
//     //         currency: order.currency,
//     //         name: "Ghotul Homestays",
//     //         order_id: order.id,
//     //         prefill: {
//     //             name: formData.firstName + " " + formData.lastName,
//     //             email: formData.email,
//     //             contact: formData.phone,
//     //         },
//     //         handler: async function (response: any) {
//     //             // 3️⃣ Verify Payment
//     //             const verifyRes = await fetch(`${baseUrl}/api/payment/verify`, {
//     //                 method: "POST",
//     //                 headers: { "Content-Type": "application/json" },
//     //                 body: JSON.stringify(response),
//     //             });

//     //             const verify = await verifyRes.json();
//     //             if (!verify.success) return alert("Payment verification failed");

//     //             // 4️⃣ Save Booking + Send Emails
//     //             await fetch(`${baseUrl}/api/booking/sendBookingEmails`, {
//     //                 method: "POST",
//     //                 headers: { "Content-Type": "application/json" },
//     //                 body: JSON.stringify({
//     //                     ...formData,
//     //                     room,
//     //                     checkIn,
//     //                     checkOut,
//     //                     subId: room.id,
//     //                     payment: {
//     //                         orderId: response.razorpay_order_id,
//     //                         paymentId: response.razorpay_payment_id,
//     //                         signature: response.razorpay_signature,
//     //                         status: "paid",
//     //                     },
//     //                 }),
//     //             });

//     //             alert("Payment + Booking Success");
//     //         },
//     //         theme: { color: "#8B3B0F" },
//     //     };

//     //     const rzp1 = new window.Razorpay(options);
//     //     rzp1.open();
//     // };

//     /**
//  * USER CLICKS "CONFIRM BOOKING" BUTTON 
//  * ------------------------------------
//  * Booking submit karega → payment initialize karega
//  */
//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();

//         if (!agreed) return alert("Please accept Terms & Conditions");

//         // ◀ NOT SENDING EMAIL HERE ANYMORE  
//         // ▶ Only start the payment flow now

//         handlePayment();
//     };


//     /**
//      * PAYMENT FLOW (ORDER → CHECKOUT → VERIFY → SAVE)
//      */
//     const handlePayment = async () => {
//         const amount = Number(room.totalPrice) * 100;

//         // 1️⃣ Create Razorpay Order
//         const orderRes = await fetch(`${baseUrl}/api/payment/create-order`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 amount,
//                 currency: "INR",
//                 receipt: "receipt_" + Date.now(),
//             }),
//         });

//         const order = await orderRes.json();
//         if (!order.id) return alert("Order creation failed!");


//         // 2️⃣ Razorpay Checkout Options
//         const options: any = {
//             key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//             amount: order.amount,
//             currency: order.currency,
//             name: "Ghotul Homestays",
//             description: "Room Booking Payment",
//             order_id: order.id,

//             prefill: {
//                 name: `${formData.firstName} ${formData.lastName}`,
//                 email: formData.email,
//                 contact: formData.phone,
//             },

//             theme: { color: "#8B3B0F" },

//             // 3️⃣ Razorpay success handler
//             handler: async (response: any) => {

//                 // Verify payment on backend
//                 const verifyRes = await fetch(`${baseUrl}/api/payment/verify`, {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify(response),
//                 });

//                 const verify = await verifyRes.json();
//                 if (!verify.success) {
//                     return alert("Payment verification failed!");
//                 }

//                 // 4️⃣ Now store booking 📩 & send email
//                 const bookingRes = await fetch(`${baseUrl}/api/booking/sendBookingEmails`, {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify({
//                         ...formData,
//                         room,
//                         checkIn,
//                         checkOut,
//                         subId: room.id,
//                         payment: {
//                             orderId: response.razorpay_order_id,
//                             paymentId: response.razorpay_payment_id,
//                             signature: response.razorpay_signature,
//                             status: "paid",
//                         },
//                     }),
//                 });

//                 const booking = await bookingRes.json();
//                 if (booking.success) {
//                     alert("Payment Successful & Booking Confirmed!");
//                 } else {
//                     alert("Payment done but booking email failed!");
//                 }
//             },
//         };

//         // 4️⃣ Open Razorpay window
//         const rzp = new window.Razorpay(options);
//         rzp.open();
//     };

//     return (
//         <>
//             <div
//                 className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
//                 style={{
//                     backgroundImage: `url("/Images/slide/2.png")`,
//                 }}
//             >
//                 {/* Overlay */}
//                 <div className="absolute inset-0 bg-black/25"></div>

//             </div>
//             <section className="min-h-screen light-brown-bg py-12 px-6 sm:px-10">
//                 <div className="max-w-6xl mx-auto bg-[#fff8f0] rounded-3xl shadow-xl p-6 sm:p-10 flex flex-col lg:flex-row gap-10">
//                     {/* Form */}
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
//                                         type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
//                                         name={field}
//                                         value={(formData as any)[field]}
//                                         onChange={(e) =>
//                                             setFormData({ ...formData, [field]: e.target.value })
//                                         }
//                                         placeholder={`Enter Your ${field.replace(/^\w/, (c) => c.toUpperCase())}`}
//                                         className="w-full p-4 bg-[#fffaf4] border border-[#d8c1a6] rounded-xl focus:border-[#b48a60] outline-none"
//                                         required
//                                     />
//                                 </div>
//                             ))}

//                             <div className="flex items-start gap-3 mt-4">
//                                 <input
//                                     type="checkbox"
//                                     id="agree"
//                                     checked={agreed}
//                                     onChange={(e) => setAgreed(e.target.checked)}
//                                     className="mt-1 w-5 h-5 accent-[#a97648] cursor-pointer"
//                                     required
//                                 />
//                                 <label htmlFor="agree" className="text-sm text-[#4b3824] leading-snug cursor-pointer">
//                                     I agree to the <span> </span>
//                                     <Link href="/privacyPolicy" className="text-[#a97648] underline"
//                                         target="_blank"
//                                         rel="noopener noreferrer">Privacy Policy</Link>
//                                     <span> </span>    and <span> </span>
//                                     <Link href="/TermsConditions" className="text-[#a97648] underline"
//                                         target="_blank"
//                                         rel="noopener noreferrer">Terms & Conditions</Link>


//                                 </label>
//                             </div>

//                             <button
//                                 type="submit"
//                                 disabled={!agreed}
//                                 onClick={handlePayment}
//                                 className={`${agreed ? "brown-bg hover:bg-[#a97648] cursor-pointer" : "bg-gray-400 cursor-not-allowed"} text-white font-semibold py-3 px-6 rounded-full transition-all mt-6 w-full sm:w-auto`}
//                             >
//                                 Confirm Booking
//                             </button>
//                         </form>

//                         {showModal && (
//                             <div className="mt-6 flex items-center gap-3">
//                                 {status.type === "loading" ? (
//                                     <ArrowPathIcon className="w-6 h-6 text-blue-500 animate-spin" />
//                                 ) : status.type === "success" ? (
//                                     <CheckCircleIcon className="w-6 h-6 text-green-600" />
//                                 ) : null}
//                                 <p className={`font-medium ${status.type === "success" ? "text-green-700" : status.type === "loading" ? "text-blue-700" : "text-red-700"}`}>
//                                     {status.text}
//                                 </p>
//                             </div>
//                         )}
//                     </div>

//                     {/* Summary */}
//                     <div className="w-full lg:w-[400px] bg-white rounded-2xl shadow-lg p-6">
//                         <img src={`/${image}`} alt={room.title} className="rounded-xl w-full h-48 object-cover mb-4" />
//                         <h3 className="text-lg font-semibold text-[#3e2c19]">{room.title}</h3>
//                         <p className="text-sm text-gray-500 mt-1">{room.roomDetails}</p>
//                         <div className="border-t border-gray-200 my-4"></div>
//                         <div className="text-sm text-gray-600 space-y-1">
//                             <p><span className="font-semibold text-[#5a3c22]">Size:</span> {room.size}</p>
//                             <p><span className="font-semibold text-[#5a3c22]">Check In:</span> {checkIn}</p>
//                             <p><span className="font-semibold text-[#5a3c22]">Check Out:</span> {checkOut}</p>
//                             <p><span className="font-semibold text-[#5a3c22]">Total Nights:</span> {room.nights}</p>
//                         </div>
//                         <div className="border-t border-gray-200 my-4"></div>
//                         <p className="text-lg font-semibold text-[#3e2c19] flex justify-between">Total Cost:<span className="brown-text">₹{room.totalPrice}</span></p>
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// }




/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import Popup from "./components/Popup";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function CheckoutPage() {
    const form = useRef<HTMLFormElement>(null);
    const params = useParams();
    const searchParams = useSearchParams();
    // const image = searchParams.get("images") ?? "Images/RoomDetails/Drom6/1.png";
const rawImage = searchParams.get("images");
const image = rawImage ? decodeURIComponent(rawImage) : "Images/RoomDetails/Drom6/1.png";


    // ROOM DETAILS
    const room = {
        id: params.id,
        title: searchParams.get("title") || "Deluxe Room",
        price: searchParams.get("price") || "120",
        size: searchParams.get("size") || "35m²",
        roomDetails: searchParams.get("description") || "",
        nights: searchParams.get("nights") || "1",
        totalPrice: searchParams.get("totalPrice") || searchParams.get("price"),
    };

    const checkIn = searchParams.get("checkIn") || "";
    const checkOut = searchParams.get("checkOut") || "";

    // FORM DATA
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });

    const [agreed, setAgreed] = useState(false);

    // POPUP
    const [popup, setPopup] = useState({
        show: false,
        title: "",
        message: "",
    });

    /** -----------------------------------
     *  CONFIRM BOOKING → PAYMENT
     * ----------------------------------*/
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!agreed) {
            return setPopup({
                show: true,
                title: "Agreement Required",
                message: "Please accept Terms & Conditions.",
            });
        }
        handlePayment();
    };

    /** -----------------------------------
     *  PAYMENT PROCESS
     * ----------------------------------*/
    const handlePayment = async () => {
        // const amount = Number(room.totalPrice) * 100;
        const baseAmount = Number(room.totalPrice);
        const gst = baseAmount * 0.05;
        const finalAmount = baseAmount + gst;

        const amount = Math.round(finalAmount * 100);

        // 1️⃣ CREATE ORDER
        const orderRes = await fetch(`${baseUrl}/api/payment/create-order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                amount,
                currency: "INR",
                receipt: "receipt_" + Date.now(),
            }),
        });

        const order = await orderRes.json();

        if (!order.id) {
            return setPopup({
                show: true,
                title: "Order Creation Failed ❌",
                message: "Unable to initialize payment. Try again later!",
            });
        }

        // console.log("Razorpay Key:", process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);

        // 2️⃣ RAZORPAY OPTIONS
        const options = {
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: order.currency,
            name: "Ghotul Homestays",
            description: "Room Booking Payment",
            order_id: order.id,

            prefill: {
                name: `${formData.firstName} ${formData.lastName}`,
                email: formData.email,
                contact: formData.phone,
            },

            theme: { color: "#8B3B0F" },

            handler: async (response: any) => {
                // 3️⃣ VERIFY PAYMENT
                const verifyRes = await fetch(`${baseUrl}/api/payment/verify`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(response),
                });

                const verify = await verifyRes.json();

                if (!verify.success) {
                    return setPopup({
                        show: true,
                        title: "Verification Failed ❌",
                        message:
                            "Payment received but signature verification failed. Contact support.",
                    });
                }

                // 4️⃣ SAVE BOOKING + SEND EMAIL
                const bookingRes = await fetch(
                    `${baseUrl}/api/booking/sendBookingEmails`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            ...formData,
                            room,
                            checkIn,
                            checkOut,
                            subId: room.id,
                            payment: {
                                orderId: response.razorpay_order_id,
                                paymentId: response.razorpay_payment_id,
                                signature: response.razorpay_signature,
                                status: "paid",
                            },
                        }),
                    }
                );

                const booking = await bookingRes.json();

                if (!booking.success) {
                    return setPopup({
                        show: true,
                        title: "Booking Error ⚠️",
                        message:
                            "Payment successful but booking email could not be sent.",
                    });
                }

                // SUCCESS POPUP
                setPopup({
                    show: true,
                    title: "Booking Confirmed 🎉",
                    message: "Payment successful! Confirmation email sent.",
                });
            },
        };

        // OPEN CHECKOUT
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
    };

    return (
        <>
            {/* POPUP */}
            <Popup
                show={popup.show}
                title={popup.title}
                message={popup.message}
                onClose={() => setPopup({ ...popup, show: false })}
            />

            {/* HERO SECTION */}
            <div
                className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
                style={{ backgroundImage: `url("/Images/slide/2.png")` }}
            >
                <div className="absolute inset-0 bg-black/25"></div>
            </div>

            {/* MAIN CONTENT */}
            <section className="min-h-screen light-brown-bg py-12 px-6 sm:px-10">
                <div className="max-w-6xl mx-auto bg-[#fff8f0] rounded-3xl shadow-xl p-6 sm:p-10 flex flex-col lg:flex-row gap-10">

                    {/* LEFT SIDE - FORM */}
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
                                        type={
                                            field === "email"
                                                ? "email"
                                                : field === "phone"
                                                    ? "tel"
                                                    : "text"
                                        }
                                        name={field}
                                        value={(formData as any)[field]}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                [field]: e.target.value,
                                            })
                                        }
                                        className="w-full p-4 bg-[#fffaf4] border border-[#d8c1a6] rounded-xl focus:border-[#b48a60] outline-none"
                                        placeholder={`Enter your ${field}`}
                                        required
                                    />
                                </div>
                            ))}

                            {/* AGREEMENT CHECKBOX */}
                            <div className="flex items-start gap-3 mt-4">
                                <input
                                    type="checkbox"
                                    id="agree"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    className="mt-1 w-5 h-5 accent-[#a97648] cursor-pointer"
                                    required
                                />
                                <label
                                    htmlFor="agree"
                                    className="text-sm text-[#4b3824] leading-snug cursor-pointer"
                                >
                                    I agree to the{" "}
                                    <Link
                                        href="/privacyPolicy"
                                        className="text-[#a97648] underline"
                                        target="_blank"
                                    >
                                        Privacy Policy
                                    </Link>{" "}
                                    and{" "}
                                    <Link
                                        href="/TermsConditions"
                                        className="text-[#a97648] underline"
                                        target="_blank"
                                    >
                                        Terms & Conditions
                                    </Link>
                                </label>
                            </div>

                            {/* BUTTON */}
                            <button
                                type="submit"
                                disabled={!agreed}
                                className={`${agreed
                                    ? "brown-bg hover:bg-[#a97648]"
                                    : "bg-gray-400 cursor-not-allowed"
                                    } text-white font-semibold py-3 px-6 rounded-full transition-all mt-6 w-full sm:w-auto`}
                            >
                                Confirm Booking
                            </button>
                        </form>
                    </div>

                    {/* RIGHT SIDE - SUMMARY */}
                    <div className="w-full lg:w-[400px] bg-white rounded-2xl shadow-lg p-6">
                        <img
                            src={`/${decodeURIComponent(image)}`}
                            alt={room.title}
                            className="rounded-xl w-full h-48 object-cover mb-4"
                        />

                        <h3 className="text-lg font-semibold text-[#3e2c19]">
                            {room.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            {room.roomDetails}
                        </p>

                        <div className="border-t border-gray-200 my-4" />

                        <div className="text-sm text-gray-600 space-y-1">
                            <p>
                                <span className="font-semibold text-[#5a3c22]">
                                    Size:
                                </span>{" "}
                                {room.size}
                            </p>
                            <p>
                                <span className="font-semibold text-[#5a3c22]">
                                    Check In:
                                </span>{" "}
                                {checkIn}
                            </p>
                            <p>
                                <span className="font-semibold text-[#5a3c22]">
                                    Check Out:
                                </span>{" "}
                                {checkOut}
                            </p>
                            <p>
                                <span className="font-semibold text-[#5a3c22]">
                                    Total Nights:
                                </span>{" "}
                                {room.nights}
                            </p>
                        </div>

                        <div className="border-t border-gray-200 my-4" />

                        <p className="text-lg font-semibold text-[#3e2c19] flex justify-between">
                            Total Cost:
                            <span className="brown-text">₹{room.totalPrice}+GST</span>
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
