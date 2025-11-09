"use client";

import dynamic from "next/dynamic";
import { AuthProvider } from "../authContext";

const LayoutWithAuth = dynamic(() => import("../app/LayoutWithAuth"), {
    ssr: false,
    loading: () => (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#fffdf8]">
            <div className="w-12 h-12 border-4 border-[#8B3B0F]/30 border-t-[#8B3B0F] rounded-full animate-spin"></div>
            <p className="mt-4 text-[#8B3B0F] text-lg font-medium tracking-wide">Loading...</p>
        </div>
    ),
});

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <LayoutWithAuth>{children}</LayoutWithAuth>
        </AuthProvider>
    );
}
