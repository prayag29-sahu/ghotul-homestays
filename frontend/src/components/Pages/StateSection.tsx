// "use client";

// import { motion } from "framer-motion";
// import { FaGoogle, FaHotel, FaRegThumbsUp, FaUserFriends } from "react-icons/fa";
// import { MdVerified } from "react-icons/md";

// export default function StatsSection() {
//     const stats = [
//         {
//             icon: <FaGoogle className="text-[#4285F4]" />,
//             number: "4.8★",
//             label: "Google Rating",
//             color: "from-[#4285F4] to-[#34A853]",
//         },
//         {
//             icon: <FaHotel className="text-[#003580]" />,
//             number: "9.4/10",
//             label: "Booking.com Rating",
//             color: "from-[#003580] to-[#0071c2]",
//         },
//         {
//             icon: <MdVerified className="text-[#00A859]" />,
//             number: "YHAI",
//             label: "Certified Hostel",
//             color: "from-[#00A859] to-[#1DB954]",
//         },
//         {
//             icon: <FaUserFriends className="text-[#8B3B0F]" />,
//             number: "1,000+",
//             label: "Happy Guests",
//             color: "from-[#8B3B0F] to-[#D2691E]",
//         },
//     ];

//     return (
//         <section className="w-full bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] py-10 sm:py-14">
//             <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-8">
//                 {stats.map((item, i) => (
//                     <motion.div
//                         key={i}
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.5, delay: i * 0.2 }}
//                         viewport={{ once: true }}
//                         whileHover={{ scale: 1.05, rotate: 1 }}
//                         className="
//               flex flex-col items-center justify-center 
//               text-center bg-white rounded-2xl 
//               shadow-md hover:shadow-xl transition-all 
//               p-6 sm:p-8 border border-[#8B3B0F]/10 relative overflow-hidden
//             "
//                     >
//                         {/* Glow background */}
//                         <div
//                             className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 blur-3xl`}
//                         ></div>

//                         {/* Icon */}
//                         <motion.div
//                             animate={{
//                                 y: [0, -5, 0],
//                             }}
//                             transition={{
//                                 repeat: Infinity,
//                                 duration: 2.5,
//                                 ease: "easeInOut",
//                                 delay: i * 0.2,
//                             }}
//                             className="text-4xl sm:text-5xl mb-3 z-10"
//                         >
//                             {item.icon}
//                         </motion.div>

//                         {/* Number */}
//                         <h3 className="text-2xl sm:text-3xl font-bold text-[#8B3B0F] z-10">
//                             {item.number}
//                         </h3>

//                         {/* Label */}
//                         <p className="text-sm sm:text-base text-gray-700 mt-1 z-10">
//                             {item.label}
//                         </p>

//                         {/* Animated underline */}
//                         <motion.span
//                             initial={{ width: 0 }}
//                             whileHover={{ width: "60%" }}
//                             transition={{ duration: 0.4 }}
//                             className="block h-[2px] bg-[#8B3B0F] mt-3 rounded-full z-10"
//                         />
//                     </motion.div>
//                 ))}
//             </div>
//         </section>
//     );
// }



"use client";

import { motion } from "framer-motion";
import { FaGoogle, FaHotel, FaLock, FaUserFriends, FaUtensils, FaWifi } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

export default function StatsSection() {
    const stats = [
        {
            icon: <FaGoogle className="text-[#4285F4]" />,
            number: "4.8★",
            label: "Google Rating",
            color: "from-[#4285F4] to-[#34A853]",
        },
        {
            icon: <FaHotel className="text-[#003580]" />,
            number: "9.4/10",
            label: "Booking.com Rating",
            color: "from-[#003580] to-[#0071c2]",
        },
        {
            icon: <MdVerified className="text-[#00A859]" />,
            number: "YHAI",
            label: "Certified",
            color: "from-[#00A859] to-[#1DB954]",
        },
        {
            icon: <FaUserFriends className="text-[#8B3B0F]" />,
            number: "1,000+",
            label: "Happy Guests",
            color: "from-[#8B3B0F] to-[#D2691E]",
        },
    ];

    return (
        <section className="w-full bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] py-4 pt-0 sm:py-6">
            <div className="max-w-6xl mx-auto px-3 grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-6">
                {stats.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.15 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05, rotate: 1 }}
                        className="
              flex flex-col items-center justify-center text-center
              bg-white rounded-xl shadow-md hover:shadow-lg 
              transition-all duration-300 p-3 sm:p-4
              border border-[#8B3B0F]/10 relative overflow-hidden
              max-h-[110px] sm:max-h-[120px]
            "
                    >
                        {/* Subtle Glow */}
                        <div
                            className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 blur-2xl`}
                        />

                        {/* Icon */}
                        <motion.div
                            animate={{ y: [0, -3, 0] }}
                            transition={{
                                repeat: Infinity,
                                duration: 2.5,
                                ease: "easeInOut",
                                delay: i * 0.1,
                            }}
                            className="text-2xl sm:text-3xl mb-1 z-10"
                        >
                            {item.icon}
                        </motion.div>

                        {/* Number */}
                        <h3 className="text-lg sm:text-xl font-bold text-[#8B3B0F] z-10 leading-tight">
                            {item.number}
                        </h3>

                        {/* Label */}
                        <p className="text-xs sm:text-sm text-gray-700 mt-0.5 z-10">
                            {item.label}
                        </p>

                        {/* Underline Animation */}
                        <motion.span
                            initial={{ width: 0 }}
                            whileHover={{ width: "40%" }}
                            transition={{ duration: 0.3 }}
                            className="block h-[2px] bg-[#8B3B0F] mt-1 rounded-full z-10"
                        />
                    </motion.div>
                ))}
            </div>
        </section>
        // <section className="bg-[#fffaf3] py-6 sm:py-10">
        //     <div className="max-w-6xl mx-auto px-4 grid grid-cols-3 sm:grid-cols-6 gap-4 text-center">
        //         {[
        //             { icon: <FaGoogle className="text-[#4285F4]" />, label: "Google", value: "4.8★" },
        //             { icon: <FaHotel className="text-[#003580]" />, label: "Booking.com", value: "9.4/10" },
        //             { icon: <MdVerified className="text-[#00A859]" />, label: "YHAI Certified", value: "Trusted" },
        //             // { icon: <FaWifi className="text-[#8B3B0F]" />, label: "High-Speed WiFi" },
        //             // { icon: <FaUtensils className="text-[#8B3B0F]" />, label: "Kitchen Access" },
        //             // { icon: <FaLock className="text-[#8B3B0F]" />, label: "24x7 Security" },
        //         ].map((item, i) => (
        //             <motion.div
        //                 key={i}
        //                 initial={{ opacity: 0, y: 20 }}
        //                 whileInView={{ opacity: 1, y: 0 }}
        //                 transition={{ duration: 0.4, delay: i * 0.15 }}
        //                 className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md hover:shadow-lg p-3 sm:p-4 border border-[#8B3B0F]/10"
        //             >
        //                 <div className="text-2xl sm:text-3xl mb-1">{item.icon}</div>
        //                 <h4 className="text-sm sm:text-base font-medium text-[#8B3B0F]">{item.label}</h4>
        //                 {item.value && (
        //                     <p className="text-xs sm:text-sm text-gray-600">{item.value}</p>
        //                 )}
        //             </motion.div>
        //         ))}
        //     </div>
        // </section>

    );
}
