"use client";

import React from "react";

export default function AuthPopup({ message, onClose }: { message: string; onClose: () => void }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center relative shadow-lg">
                
                <h2 className="text-2xl font-bold mb-3 text-[#8B3B0F]">Access Restricted</h2>

                <p className="text-gray-700 mb-6">{message}</p>

                <button
                    onClick={onClose}
                    className="w-full bg-[#8B3B0F] text-white py-2 rounded-lg hover:opacity-90"
                >
                    Login to Continue
                </button>

                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-black"
                    onClick={onClose}
                >
                    ✕
                </button>

            </div>
        </div>
    );
}
