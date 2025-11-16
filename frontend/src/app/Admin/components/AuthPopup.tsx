"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface AuthPopupProps {
    message?: string;
    onClose?: () => void;  // Optional callback
}

export default function AuthPopup({ message, onClose }: AuthPopupProps) {
    const router = useRouter();

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center relative shadow-xl">

                <h2 className="text-2xl font-bold mb-4 text-[#8B3B0F]">Access Restricted</h2>

                <p className="text-gray-700 mb-6">
                    {message || "You must be logged in to continue."}
                </p>

                <div className="flex justify-center gap-3">
                    <button
                        onClick={() => router.push("/login")}
                        className="px-6 py-2 rounded-full brown-bg text-white hover:opacity-90"
                    >
                        Login
                    </button>

                    <button
                        onClick={() => {
                            if (onClose) onClose();
                        }}
                        className="px-6 py-2 rounded-full border text-gray-600"
                    >
                        Close
                    </button>
                </div>

                <button
                    className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
                    onClick={() => {
                        if (onClose) onClose();
                    }}
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
