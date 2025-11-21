"use client";

import { useState, useEffect } from "react";
import { Lock, Smartphone, Monitor, Trash2 } from "lucide-react";

export default function SettingsPage() {
    const [twoFactor, setTwoFactor] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);

    // Load userId from localStorage
const [loadingUser, setLoadingUser] = useState(true);

useEffect(() => {
    if (typeof window !== "undefined") {
        const id = localStorage.getItem("userId");
        setUserId(id);
        setLoadingUser(false);
    }
}, []);

    // Load existing 2FA details
    useEffect(() => {
        if (!userId) return;

        async function fetchSettings() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/security?userId=${userId}`
                );
                const json = await res.json();
                setTwoFactor(json.data?.twoFactor || false);
            } catch (err) {
                console.error("Security fetch error:", err);
            }
        }
        fetchSettings();
    }, [userId]);

    // Toggle 2FA
    async function handleTwoFactorToggle() {
        if (!userId) return;

        const newValue = !twoFactor;

        await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/user/security/twofactor?userId=${userId}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ twoFactor: newValue }),
            }
        );

        setTwoFactor(newValue);
    }

    // Change password
    async function handleChangePassword() {
        if (!userId) return;

        const oldPass = (document.getElementById("oldPass") as HTMLInputElement).value;
        const newPass = (document.getElementById("newPass") as HTMLInputElement).value;

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/user/security/password?userId=${userId}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ oldPass, newPass }),
            }
        );

        const json = await res.json();
        alert(json.success ? "Password changed!" : json.message);
    }

    // Logout all devices
    async function handleLogoutAll() {
        if (!userId) return;

        await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/user/security/logoutAll?userId=${userId}`,
            { method: "POST" }
        );

        alert("Logged out from all devices");
    }

    // Delete account
    async function handleDeleteAccount() {
        if (!userId) return;
        if (!confirm("Are you sure you want to delete your account?")) return;

        await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/user/security/delete?userId=${userId}`,
            { method: "DELETE" }
        );

        alert("Account deleted");
    }

    if (loadingUser) {
        return <p className="text-center pt-5">Loading user…</p>;
    }

    

    return (
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 p-6 rounded-xl border shadow-sm">

            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
                Security Settings
            </h2>

            {/* Change Password */}
            <div className="mb-6 border-b pb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Lock className="text-blue-600" /> Change Password
                </h3>


                <input
                    id="oldPass"
                    type="password"
                    placeholder="Current Password"
                    className="input mt-3"
                />

                <input
                    id="newPass"
                    type="password"
                    placeholder="New Password"
                    className="input mt-3"
                />

                <button
                    onClick={handleChangePassword}
                    className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Update Password
                </button>
            </div>

            {/* Two Factor Authentication */}
            <div className="mb-6 border-b pb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
                    <Smartphone className="text-purple-600" /> Two-Factor Authentication (OTP)
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    Adds extra security using OTP during login.
                </p>

                <label className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        checked={twoFactor}
                        onChange={handleTwoFactorToggle}
                        className="w-5 h-5"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                        Enable Two-Factor OTP
                    </span>
                </label>
            </div>

            {/* Active Sessions */}
            <div className="mb-6 border-b pb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                    <Monitor className="text-green-600" /> Active Sessions
                </h3>

                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg text-sm text-gray-600 dark:text-gray-300">
                    Chrome - Windows 10 (Active Now)
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg text-sm text-gray-600 dark:text-gray-300 mt-2">
                    Safari - iPhone 14 (Last Active)
                </div>

                <button
                    onClick={handleLogoutAll}
                    className="mt-3 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                >
                    Logout All Devices
                </button>
            </div>

            {/* Delete Account */}
            <div>
                <h3 className="text-lg font-semibold flex items-center gap-2 text-red-600">
                    <Trash2 /> Delete Account
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Once deleted, your account cannot be recovered.
                </p>

                <button
                    onClick={handleDeleteAccount}
                    className="mt-3 px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                    Delete My Account
                </button>
            </div>
        </div>
    );
}
