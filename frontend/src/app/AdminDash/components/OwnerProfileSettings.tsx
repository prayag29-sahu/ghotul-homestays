"use client";

import { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaCamera, FaSave, FaLock } from "react-icons/fa";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function OwnerProfileSettings() {

    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        avatar: "",
    });

    const [passwords, setPasswords] = useState({
        oldPassword: "",
        newPassword: "",
        confirm: "",
    });

    const [preview, setPreview] = useState("");

    // Fetch owner profile
    const loadProfile = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/owner/profile`);
            const json = await res.json();

            if (json?.data) {
                setProfile(json.data);
                setPreview(json.data.avatar);
            }
        } catch (err) {
            console.error("Profile load error:", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        loadProfile();
    }, []);

    // Update basic profile
    const saveProfile = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/owner/profile/update`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(profile)
            });

            const json = await res.json();
            if (json.success) alert("Profile updated ✔");
            else alert("Error updating profile ❌");
        } catch (err) {
            console.error(err);
        }
    };

    // Update password
    const changePassword = async () => {
        if (passwords.newPassword !== passwords.confirm) {
            alert("Passwords do not match ❌");
            return;
        }

        try {
            const res = await fetch(`${BASE_URL}/api/owner/change-password`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(passwords)
            });

            const json = await res.json();
            if (json.success) alert("Password changed ✔");
            else alert(json.message || "Password change failed");
        } catch (err) {
            console.error(err);
        }
    };

    // Upload avatar
    const uploadAvatar = async (file: File) => {
        const formData = new FormData();
        formData.append("avatar", file);

        try {
            const res = await fetch(`${BASE_URL}/api/owner/upload-avatar`, {
                method: "POST",
                body: formData,
            });

            const json = await res.json();
            if (json.success) {
                setProfile({ ...profile, avatar: json.url });
                setPreview(json.url);
            } else {
                alert("Image upload failed");
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) {
        return (
            <p className="text-center text-lg text-gray-600 py-10">
                Loading Profile...
            </p>
        );
    }

    return (
        <div id="settings" className="bg-white shadow-xl rounded-xl p-6">

            <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6">
                Owner Profile & Settings
            </h2>

            {/* ==================== Profile Section ==================== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Left Panel: Avatar */}
                <div className="flex flex-col items-center">
                    <div className="relative w-36 h-36">
                        <img
                            src={preview || "/Images/default-avatar.png"}
                            className="w-full h-full rounded-full object-cover border shadow"
                        />

                        <label className="absolute bottom-0 right-0 bg-[#8B3B0F] text-white p-2 rounded-full cursor-pointer">
                            <FaCamera />
                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) uploadAvatar(file);
                                }}
                            />
                        </label>
                    </div>

                    <p className="mt-3 text-gray-600">Profile Picture</p>
                </div>

                {/* Right Panel: Basic Details */}
                <div className="space-y-4">

                    <div>
                        <label className="font-semibold flex items-center gap-2">
                            <FaUser /> Full Name
                        </label>
                        <input
                            value={profile.name}
                            onChange={(e) =>
                                setProfile({ ...profile, name: e.target.value })
                            }
                            className="w-full border p-3 rounded-md mt-1"
                        />
                    </div>

                    <div>
                        <label className="font-semibold flex items-center gap-2">
                            <FaEnvelope /> Email Address
                        </label>
                        <input
                            value={profile.email}
                            readOnly
                            className="w-full border bg-gray-100 p-3 rounded-md mt-1 cursor-not-allowed"
                        />
                    </div>

                    <div>
                        <label className="font-semibold flex items-center gap-2">
                            <FaPhone /> Phone Number
                        </label>
                        <input
                            value={profile.phone}
                            onChange={(e) =>
                                setProfile({ ...profile, phone: e.target.value })
                            }
                            className="w-full border p-3 rounded-md mt-1"
                        />
                    </div>

                    <button
                        onClick={saveProfile}
                        className="mt-4 bg-[#8B3B0F] text-white py-3 px-6 rounded-md flex items-center gap-2"
                    >
                        <FaSave /> Save Changes
                    </button>
                </div>
            </div>

            {/* ==================== Password Section ==================== */}
            <div className="mt-10 border-t pt-6">
                <h3 className="text-xl font-bold text-[#8B3B0F] mb-4">
                    Change Password
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                        <label className="font-semibold flex items-center gap-2">
                            <FaLock /> Old Password
                        </label>
                        <input
                            type="password"
                            value={passwords.oldPassword}
                            onChange={(e) =>
                                setPasswords({ ...passwords, oldPassword: e.target.value })
                            }
                            className="w-full border p-3 rounded-md mt-1"
                        />
                    </div>

                    <div>
                        <label className="font-semibold flex items-center gap-2">
                            <FaLock /> New Password
                        </label>
                        <input
                            type="password"
                            value={passwords.newPassword}
                            onChange={(e) =>
                                setPasswords({ ...passwords, newPassword: e.target.value })
                            }
                            className="w-full border p-3 rounded-md mt-1"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">Confirm Password</label>
                        <input
                            type="password"
                            value={passwords.confirm}
                            onChange={(e) =>
                                setPasswords({ ...passwords, confirm: e.target.value })
                            }
                            className="w-full border p-3 rounded-md mt-1"
                        />
                    </div>

                </div>

                <button
                    onClick={changePassword}
                    className="mt-5 bg-[#8B3B0F] text-white py-3 px-6 rounded-md"
                >
                    Update Password
                </button>
            </div>
        </div>
    );
}
