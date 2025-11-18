"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PopupMessageProps {
    message: string;
    type?: "success" | "error";
    onClose: () => void;
}

export default function PopupMessage({
    message,
    type = "success",
    onClose,
}: PopupMessageProps) {

    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`fixed top-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl shadow-lg z-50 text-white font-semibold flex items-center gap-3
          ${type === "success" ? "bg-green-600" : "bg-red-600"}`}
            >
                {/* Icon */}
                {type === "success" ? (
                    <span className="text-2xl">✔</span>
                ) : (
                    <span className="text-2xl">✖</span>
                )}

                {/* Message */}
                <span>{message}</span>

                {/* Close button */}
                <button onClick={onClose} className="ml-3 text-white text-xl">×</button>
            </motion.div>
        </AnimatePresence>
    );
}
