"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface UserProfile {
    name: string;
    email: string;
    phone: string;
    gender: string;
    dob: string;
    address: string;
    city: string;
    state: string;
    country: string;
    avatarUrl?: string;
}

export default function ProfilePage() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    // ⭐ Load actual userId from localStorage
useEffect(() => {
    if (typeof window !== "undefined") {
        const id = localStorage.getItem("userId");
        setUserId(id);
        setLoading(false);
    }
}, []);

    // ⭐ Fetch user profile when userId is available
    useEffect(() => {
        if (!userId) return;

        async function fetchUser() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/profile?userId=${userId}`
                );

                const json = await res.json();
                setUser(json.data || null);
            } catch (error) {
                console.error("Profile fetch error:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [userId]);

    // ⭐ Save Profile
    async function handleSave() {
        if (!user || !userId) return;

        try {
            await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/user/profile/update?userId=${userId}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(user),
                }
            );

            alert("Profile updated successfully!");
        } catch (error) {
            console.error("Profile update error:", error);
        }
    }

    // if (!userId) return <p className="text-center py-5">Loading user...</p>;
    if (loading || !user) return <p className="text-center py-5">Loading...</p>;

    return (
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-sm border rounded-xl p-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
                Edit Profile
            </h2>

            {/* Avatar */}
            <div className="flex items-center gap-5 mb-6">
                <Image
                    src={user.avatarUrl || "/default-avatar.png"}
                    alt="Avatar"
                    width={80}
                    height={80}
                    className="rounded-full border"
                />

                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm shadow hover:bg-blue-700">
                    Change Photo
                </button>
            </div>

            {/* FORM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Name */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                        Full Name
                    </label>
                    <input
                        type="text"
                        value={user.name}
                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                        className="input"
                    />
                </div>

                {/* Phone */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                        Phone Number
                    </label>
                    <input
                        type="text"
                        value={user.phone}
                        onChange={(e) => setUser({ ...user, phone: e.target.value })}
                        className="input"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                        Email (readonly)
                    </label>
                    <input
                        type="text"
                        value={user.email}
                        readOnly
                        className="input bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                    />
                </div>

                {/* Gender */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                        Gender
                    </label>
                    <select
                        value={user.gender}
                        onChange={(e) => setUser({ ...user, gender: e.target.value })}
                        className="input"
                    >
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {/* DOB */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                        Date of Birth
                    </label>
                    <input
                        type="date"
                        value={user.dob}
                        onChange={(e) => setUser({ ...user, dob: e.target.value })}
                        className="input"
                    />
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                        Address
                    </label>
                    <input
                        type="text"
                        value={user.address}
                        onChange={(e) => setUser({ ...user, address: e.target.value })}
                        className="input"
                    />
                </div>

                {/* City */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">City</label>
                    <input
                        type="text"
                        value={user.city}
                        onChange={(e) => setUser({ ...user, city: e.target.value })}
                        className="input"
                    />
                </div>

                {/* State */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">State</label>
                    <input
                        type="text"
                        value={user.state}
                        onChange={(e) => setUser({ ...user, state: e.target.value })}
                        className="input"
                    />
                </div>

                {/* Country */}
                <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">Country</label>
                    <input
                        type="text"
                        value={user.country}
                        onChange={(e) => setUser({ ...user, country: e.target.value })}
                        className="input"
                    />
                </div>
            </div>

            {/* Save Button */}
            <button
                onClick={handleSave}
                className="mt-6 w-full py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
            >
                Save Changes
            </button>
        </div>
    );
}






// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";

// interface UserProfile { name: string; email: string; phone?: string; gender?: string; dob?: string; address?: string; city?: string; state?: string; country?: string; avatarUrl?: string }

// export default function ProfilePage() {
//     const [user, setUser] = useState<UserProfile | null>(null);
//     const [loading, setLoading] = useState(true);
//     const userId = "123";

//     useEffect(() => {
//         async function load() {
//             try {
//                 const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile?userId=${userId}`);
//                 const json = await res.json();
//                 setUser(json.data);
//             } catch (e) { console.error(e); }
//             setLoading(false);
//         }
//         load();
//     }, []);

//     async function save() {
//         if (!user) return;
//         await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile/update?userId=${userId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(user) });
//         alert("Saved");
//     }

//     if (loading) return <p>Loading...</p>;

//     return (
//         <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6">
//             <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>

//             <div className="flex gap-4 items-center mb-4">
//                 <Image src={user?.avatarUrl || "/default-avatar.png"} width={80} height={80} alt="avatar" className="rounded-full" />
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded">Change Photo</button>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 <input className="input" value={user?.name ?? ""} onChange={(e) => setUser({ ...user!, name: e.target.value })} />
//                 <input className="input bg-gray-100 cursor-not-allowed" value={user?.email ?? ""} readOnly />
//                 <input className="input" value={user?.phone ?? ""} onChange={(e) => setUser({ ...user!, phone: e.target.value })} />
//                 <select className="input" value={user?.gender ?? ""} onChange={(e) => setUser({ ...user!, gender: e.target.value })}>
//                     <option value="">Select Gender</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
//                 </select>
//                 <input type="date" className="input" value={user?.dob ?? ""} onChange={(e) => setUser({ ...user!, dob: e.target.value })} />
//                 <input className="input" value={user?.city ?? ""} onChange={(e) => setUser({ ...user!, city: e.target.value })} />
//                 <input className="input md:col-span-2" value={user?.address ?? ""} onChange={(e) => setUser({ ...user!, address: e.target.value })} />
//             </div>

//             <button onClick={save} className="mt-4 w-full py-2 bg-blue-600 text-white rounded">Save Changes</button>
//         </div>
//     );
// }
