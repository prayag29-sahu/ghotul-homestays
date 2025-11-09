// // "use client";

// // import React, { useEffect } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { IoMdClose } from "react-icons/io";

// // interface PopupProps {
// //     message: string;
// //     type?: "success" | "error" | "info";
// //     onClose: () => void;
// // }

// // const Popup: React.FC<PopupProps> = ({ message, type = "info", onClose }) => {
// //     // Auto close after 3 seconds
// //     useEffect(() => {
// //         const timer = setTimeout(onClose, 3000);
// //         return () => clearTimeout(timer);
// //     }, [onClose]);

// //     // Type-based styling
// //     const getTypeStyles = () => {
// //         switch (type) {
// //             case "success":
// //                 return "bg-green-100 border-green-500 text-green-700";
// //             case "error":
// //                 return "bg-red-100 border-red-500 text-red-700";
// //             default:
// //                 return "bg-blue-100 border-blue-500 text-blue-700";
// //         }
// //     };

// //     return (
// //         <AnimatePresence>
// //             {message && (
// //                 <motion.div
// //                     initial={{ opacity: 0, y: -30 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     exit={{ opacity: 0, y: -30 }}
// //                     transition={{ duration: 0.3 }}
// //                     className={`fixed top-6 right-6 z-50 border-l-4 shadow-lg rounded-xl p-4 w-[90%] max-w-sm ${getTypeStyles()}`}
// //                 >
// //                     <div className="flex justify-between items-start gap-3">
// //                         <p className="font-medium">{message}</p>
// //                         <button
// //                             onClick={onClose}
// //                             className="text-xl font-bold hover:text-gray-700"
// //                         >
// //                             <IoMdClose />
// //                         </button>
// //                     </div>
// //                 </motion.div>
// //             )}
// //         </AnimatePresence>
// //     );
// // };

// // export default Popup;


// "use client";

// interface PopupProps {
//     message: string;
//     type?: "success" | "error" ;
//     onClose: () => void;
// }

// export default function Popup({ message, type = "success", onClose }: PopupProps) {
//     return (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
//             <div
//                 className={`bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-sm text-center relative border-2 ${type === "success" ? "border-green-500" : "border-red-500"
//                     }`}
//             >
//                 <p
//                     className={`font-semibold text-lg ${type === "success" ? "text-green-600" : "text-red-600"
//                         }`}
//                 >
//                     {message}
//                 </p>
//                 <button
//                 aria-label="close popup"
//                     className="absolute top-2 right-2 text-gray-600 hover:text-black font-bold"
//                     onClick={onClose}
//                 >
//                     ✕
//                 </button>
//                 <button
//                 aria-label="Ok"
//                     className={`mt-4 px-4 py-2 rounded-full ${type === "success"
//                             ? "brown-bg text-white hover:bg-black"
//                             : "bg-red-500 text-white hover:bg-red-600"
//                         } font-bold transition`}
//                     onClick={onClose}
//                 >
//                     OK
//                 </button>
//             </div>
//         </div>
//     );
// }







"use client";

import React, { useEffect } from "react";

interface PopupProps {
    message: string;
    type?: "success" | "error";
    onClose?: () => void;
    duration?: number;
}

export default function Popup({ message, type = "success", onClose, duration = 3000 }: PopupProps) {
    useEffect(() => {
        const t = setTimeout(() => onClose?.(), duration);
        return () => clearTimeout(t);
    }, [onClose, duration]);

    return (
        <div className="fixed right-6 top-6 z-50">
            <div className={`max-w-xs px-4 py-3 rounded-lg shadow-lg border ${type === "success" ? "bg-white border-green-200" : "bg-white border-red-200"}`}>
                <div className="flex items-start gap-3">
                    <div className={`mt-0.5 w-3 h-3 rounded-full ${type === "success" ? "bg-green-500" : "bg-red-500"}`} />
                    <div>
                        <p className="text-sm font-semibold text-gray-800">{type === "success" ? "Success" : "Error"}</p>
                        <p className="text-sm text-gray-600 mt-1">{message}</p>
                    </div>
                    <button aria-label="close" onClick={() => onClose?.()} className="ml-3 text-gray-400 hover:text-gray-600">
                        ✕
                    </button>
                </div>
            </div>
        </div>
    );
}
