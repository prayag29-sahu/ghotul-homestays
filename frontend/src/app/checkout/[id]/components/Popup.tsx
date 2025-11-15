import "../components/Popup.css"
export default function Popup({
    show,
    title,
    message,
    type = "success",
    onClose,
}: {
    show: boolean;
    title: string;
    message: string;
    type?: "success" | "error";
    onClose: () => void;
}) {
    if (!show) return null;

    return (
        <div className="fixed right-6 top-6 z-50 animate-slideIn">
            <div
                className={`max-w-xs px-4 py-3 rounded-lg shadow-xl border 
                ${type === "success"
                        ? "bg-white border-green-200"
                        : "bg-white border-red-200"
                    }`}
            >
                <div className="flex items-start gap-3">
                    {/* Status dot */}
                    <div
                        className={`mt-1 w-3 h-3 rounded-full 
                        ${type === "success" ? "bg-green-500" : "bg-red-500"}`}
                    />

                    {/* Text area */}
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-800">
                            {title}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">{message}</p>
                    </div>

                    {/* Close button */}
                    <button
                        aria-label="close"
                        onClick={onClose}
                        className="ml-2 text-gray-400 hover:text-gray-600"
                    >
                        ✕
                    </button>
                </div>
            </div>
        </div>
    );
}
