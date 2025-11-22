/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Settings.tsx
"use client";
import React, { useEffect, useState } from "react";

export default function SettingsSection({ user }: { user: any }) {
    const [twoFactor, setTwoFactor] = useState(false);
    useEffect(() => {
        if (!user) return;
        setTwoFactor(user.twoFactor || false);
    }, [user]);

    async function toggleTF() {
        const val = !twoFactor;
        setTwoFactor(val);
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/security/twofactor?email=${encodeURIComponent(user.email)}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ twoFactor: val }),
        }).catch(console.error);
        alert("Updated");
    }

    return (
        // <div className="max-w-2xl bg-white dark:bg-gray-800 p-6 rounded shadow">
        //     <h3 className="text-lg font-semibold mb-4">Security Settings</h3>

        //     <div className="flex items-center justify-between">
        //         <div>
        //             <div className="font-medium">Two Factor Authentication</div>
        //             <div className="text-sm text-gray-500">Enable or disable OTP</div>
        //         </div>
        //         <div>
        //             <input type="checkbox" checked={twoFactor} onChange={toggleTF} />
        //         </div>
        //     </div>
        // </div>
        <div className="max-w-2xl bg-white p-6 rounded-lg shadow border w-full mx-auto">
    <h3 className="text-lg font-semibold mb-5 text-gray-800">
        Security Settings
    </h3>

    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
            <div className="font-medium text-gray-800">
                Two Factor Authentication
            </div>
            <div className="text-sm text-gray-500">
                Enable or disable OTP verification
            </div>
        </div>

        {/* Toggle Switch */}
        <label className="inline-flex items-center cursor-pointer">
            <input
                type="checkbox"
                checked={twoFactor}
                onChange={toggleTF}
                className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer dark:bg-gray-700 
                peer-checked:bg-blue-600 transition-all"></div>
            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full 
                peer-checked:translate-x-5 transition-all"></div>
        </label>
    </div>
</div>

    );
}
