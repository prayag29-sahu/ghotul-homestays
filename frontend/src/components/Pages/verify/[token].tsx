/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function VerifyPage({ searchParams }: any) {
    const [status, setStatus] = useState("Verifying...");

    useEffect(() => {
        const verifyEmail = async () => {
            const token = searchParams?.token;
            const email = searchParams?.email;

            if (!token || !email) {
                setStatus("Invalid verification link.");
                return;
            }

            try {
                const res = await axios.post("/api/email/verifyEmail", { token, email });
                if (res.data.success) {
                    setStatus("✅ Email verified successfully! You can now log in.");
                } else {
                    setStatus("❌ Invalid or expired verification link.");
                }
            } catch (err) {
                console.error(err);
                setStatus("❌ Invalid or expired verification link.");
            }
        };
        verifyEmail();
    }, [searchParams]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="bg-white shadow-lg rounded-xl p-6 w-[90%] max-w-md text-center">
                <h1 className="text-2xl font-bold mb-4">Email Verification</h1>
                <p className="text-lg">{status}</p>
            </div>
        </div>
    );
}
