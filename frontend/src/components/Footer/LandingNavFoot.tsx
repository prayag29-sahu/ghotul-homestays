
"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";
import AvailabilityCalendar from "../Pages/AvailabilityCalander";
import { IoMdClose } from "react-icons/io";



export default function BottomNav() {

    const [showEnquiry, setShowEnquiry] = useState(false);
    const [showDatepicker, setShowDatepicker] = useState(false);

    // inside BottomNav component (same place where popup exists)

    const [formStatus, setFormStatus] = useState({ text: "", type: "" });
    const formRef = useRef<HTMLFormElement>(null);

    const handleEnquirySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus({ text: "", type: "" });

        const result = await sendEmailService(formRef.current);
        setFormStatus(result);

        if (result.type === "success" && formRef.current) {
            formRef.current.reset();
            setTimeout(() => setShowEnquiry(false), 1300); // auto close popup after success
        }
    };

    return (
        <>
            {/* 🌟 Bottom Sticky Contact Bar */}
            <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-[100%] sm:w-[450px] bg-white shadow-xl flex items-center justify-between px-4 py-2 animate-slideUp border border-[#4b0082]/30">

                {/* Enquire Now Button */}
                {/* <motion.button

                    whileHover={{ scale: 1.15, rotate: 3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowEnquiry(true)}
                    className="flex items-center gap-2 brown-bg text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base"
                >
                    <FaQuestionCircle className="text-[1.2rem]" />
                    <span>Enquire Now</span>
                </motion.button> */}
                <motion.button
                    onClick={() => setShowEnquiry(true)}
                    whileHover={{ scale: 1.15, rotate: 3 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 1.5, -1.5, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 3,
                        ease: "easeInOut",
                    }}
                    className="
    flex items-center gap-2 
    brown-bg text-white px-5 py-2.5 
    rounded-full shadow-lg 
    hover:shadow-[#8B3B0F]/50 
    transition-all font-semibold 
    text-sm sm:text-base cursor-pointer
  "
                >
                    <FaQuestionCircle className="text-[1.3rem] sm:text-[1.4rem]" />
                    <span>Enquire Now</span>

                    {/* ✨ Soft glow pulse animation */}
                    <span className="absolute inset-0 rounded-full pointer-events-none animate-pulse bg-white/10" />
                </motion.button>


                <AnimatePresence>
                    {showEnquiry && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 flex justify-center items-center z-[60] p-4"
                        >
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                                className="bg-white rounded-xl bottom-85 p-6 w-full max-w-md relative shadow-2xl"
                            >
                                {/* Close Button */}
                                <button
                                    onClick={() => setShowEnquiry(false)}
                                    className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
                                >
                                    ✕
                                </button>

                                {/* Title */}
                                <h2 className="text-2xl font-bold mb-5 text-gray-900 text-center">
                                    Enquire <span className="brown-text">Now</span>
                                </h2>

                                {/* Form */}
                                <form ref={formRef} onSubmit={handleEnquirySubmit} className="space-y-3">

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter Your Name*"
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"
                                        required
                                    />

                                    <div className="flex border border-gray-300 rounded-md overflow-hidden">
                                        <span className="px-3 py-2 bg-gray-100 text-gray-700 text-sm">+91</span>
                                        <input
                                            type="tel"
                                            name="contact"
                                            placeholder="Mobile number*"
                                            className="flex-1 px-3 py-2 outline-none text-sm"
                                            required
                                        />
                                    </div>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"

                                    />

                                    <textarea
                                        name="message"
                                        rows={4}
                                        placeholder="Your Message..."
                                        className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none"
                                    ></textarea>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="w-full brown-bg text-white py-2 rounded-md font-semibold  transition-all"
                                    >
                                        Submit
                                    </button>

                                    {/* Status */}
                                    {formStatus.text && (
                                        <p
                                            className={`text-center font-semibold mt-2 ${formStatus.type === "success" ? "text-green-600" : "text-red-600"
                                                }`}
                                        >
                                            {formStatus.text}
                                        </p>
                                    )}
                                </form>

                                {/* WhatsApp Footer */}
                                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-700">
                                    <FaWhatsapp className="text-[#25D366]" />
                                    <span>
                                        Want to chat with us?{" "}
                                        <a
                                            href="https://wa.me/919365737060"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[#25D366] font-semibold hover:underline"
                                        >
                                            WhatsApp now
                                        </a>
                                    </span>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>




                {/* <motion.div
          whileHover={{ scale: 1.2, rotate: 10 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative bg-white p-4 rounded-full border-[3px] border-[#4b0082] shadow-xl text-[#4b0082] flex items-center justify-center"
        >
         
          <motion.div
            animate={{
              rotate: [0, -10, 10, -8, 8, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaPhoneAlt className="text-2xl" />
          </motion.div>

         
          <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping"></span>
        </motion.div> */}
                <motion.a
                    href="tel:+919365737060"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative brown-bg p-4 rounded-full border-[3px] border-black shadow-xl text-[#4b0082] flex items-center justify-center cursor-pointer"
                    aria-label="Call Ghotul Homestays"
                >
                    {/* 🔁 Vibrating Motion Animation */}
                    <motion.div
                        animate={{
                            rotate: [0, -10, 10, -8, 8, 0],
                            y: [0, -2, 0, 2, 0],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <FaPhoneAlt className="text-2xl" />
                    </motion.div>

                    {/* 💫 Glowing Pulse Ring */}
                    <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping pointer-events-none"></span>
                </motion.a>

                {/* WhatsApp Button */}
                {/* <motion.a
                    href="https://wa.me/919365737060"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, rotate: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base"
                >
                    <FaWhatsapp className="text-[1.2rem]" />
                    <span>WhatsApp</span>
                </motion.a> */}
                {/* <button aria-label="Book a stay" onClick={() => setShowDatepicker(true)} className="flex items-center gap-2 brown-bg text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base">
                    Book a Stay
                </button> */}
                <motion.button
                    aria-label="Book a stay"
                    onClick={() => setShowDatepicker(true)}
                    whileHover={{ scale: 1.15, rotate: 3 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 1.5, -1.5, 0],
                        y: [0, -2, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 3,
                        ease: "easeInOut",
                    }}
                    className="
    relative flex items-center gap-2 
    brown-bg text-white px-5 py-2.5 
    rounded-full shadow-lg 
    hover:shadow-[#8B3B0F]/50 
    transition-all font-semibold 
    text-sm sm:text-base cursor-pointer overflow-hidden
  "
                >
                    {/* Button Text */}
                    <span>Book a Stay</span>

                    {/* 💫 Soft glow ring animation */}
                    <span
                        className="
      absolute inset-0 rounded-full 
      animate-ping bg-white/10 
      pointer-events-none
    "
                    />
                </motion.button>

                {showDatepicker && (
                    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-3 sm:p-6">
                        {/* Popup Container */}
                        <div
                            className="
        bg-[#fefcf9] rounded-2xl shadow-2xl relative
        w-full max-w-[95%] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl 
        mx-auto transition-all duration-300
        flex flex-col overflow-hidden
      "
                        >
                            {/* ❌ Close Button */}
                            <button
                                aria-label="Close availability calendar"
                                onClick={() => setShowDatepicker(false)}
                                className="
          absolute top-3 right-3
          text-gray-600 hover:text-black
          text-3xl sm:text-2xl
          p-1.5 bg-white/80 hover:bg-white rounded-full
          shadow-md transition-all duration-200 z-50
        "
                            >
                                <IoMdClose />
                            </button>

                            {/* 🧾 Header */}
                            <div
                                className="
          sticky top-0 z-10 bg-[#fefcf9] 
          text-center py-4 px-4 sm:px-6 border-b border-gray-200
        "
                            >
                                <h2
                                    className="
            text-lg sm:text-2xl font-bold text-[#8B3B0F]
            leading-tight tracking-wide
          "
                                >
                                    Room Availability Calendar
                                </h2>
                            </div>

                            {/* 📅 Scrollable Calendar Area */}
                            <div
                                className="
          flex-1 overflow-y-auto 
          px-4 sm:px-6 py-4 sm:py-6
          scrollbar-thin scrollbar-thumb-[#c9a87d]/60 scrollbar-track-transparent
          max-h-[75vh]
        "
                            >
                                <AvailabilityCalendar
                                    onBookingComplete={() => setShowDatepicker(false)}
                                    user={null}
                                />
                            </div>

                            {/* 🧍 Mobile Safe Padding */}
                            <div className="h-[40px] sm:hidden"></div>
                        </div>
                    </div>
                )}


            </div>
        </>
    );
}


async function sendEmailService(form: HTMLFormElement | null) {
    if (!form) return { text: "Form not found!", type: "error" };

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
        const res = await fetch("/api/sendContactEmail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (!res.ok) return { text: "Server Error. Try Later", type: "error" };

        const data = await res.json();
        return data;
    } catch (error) {
        return { text: "Network Error", type: "error" };
    }
}
