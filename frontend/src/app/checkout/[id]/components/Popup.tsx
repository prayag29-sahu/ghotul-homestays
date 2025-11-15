import React from "react";

interface PopupProps {
    show: boolean;
    onClose: () => void;
    title: string;
    message: string;
}

export default function Popup({ show, onClose, title, message }: PopupProps) {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-80 text-center shadow-lg">
                <h2 className="font-semibold text-lg mb-2">{title}</h2>
                <p className="text-gray-700 mb-4">{message}</p>

                <button
                    onClick={onClose}
                    className="bg-[#8B3B0F] text-white px-4 py-2 rounded-lg w-full"
                >
                    Close
                </button>
            </div>
        </div>
    );
}
