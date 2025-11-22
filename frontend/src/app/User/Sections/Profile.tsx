/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Profile.tsx
"use client";
import React, { useEffect, useState } from "react";

export default function ProfileSection({ user }: { user: any }) {
    const [profile, setProfile] = useState<any>(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!user?.email) return;
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile?email=${encodeURIComponent(user.email)}`)
            .then((r) => r.json())
            .then((j) => setProfile(j.data || null))
            .catch(console.error);
    }, [user?.email]);

    if (!profile) return <div>Loading profile...</div>;

    async function save() {
        setSaving(true);
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile/update?email=${encodeURIComponent(user.email)}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(profile),
        }).catch(console.error)
            .finally(() => setSaving(false));
        alert("Saved");
    }

    return (
        // <div className="max-w-2xl bg-white dark:bg-gray-800 p-6 rounded shadow">
        //     <h3 className="text-lg font-semibold mb-4">Edit Profile</h3>

        //     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        //         <input className="input p-2 border rounded" value={profile.username || ""} onChange={(e) => setProfile({ ...profile, username: e.target.value })} />
        //         <input className="input p-2 border rounded bg-gray-100 cursor-not-allowed" readOnly value={profile.email || ""} />
        //         <input className="input p-2 border rounded" value={profile.phone || ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
        //         <input className="input p-2 border rounded" value={profile.city || ""} onChange={(e) => setProfile({ ...profile, city: e.target.value })} />
        //         <input className="input p-2 border rounded" value={profile.state || ""} onChange={(e) => setProfile({ ...profile, state: e.target.value })} />
        //         <input className="input p-2 border rounded" value={profile.country || ""} onChange={(e) => setProfile({ ...profile, country: e.target.value })} />
        //         <input className="input p-2 border rounded md:col-span-2" value={profile.address || ""} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
        //     </div>

        //     <div className="mt-4">
        //         <button onClick={save} disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded">{saving ? "Saving..." : "Save Changes"}</button>
        //     </div>
        // </div>
        <div className="max-w-2xl bg-white p-6 rounded-lg shadow-md border mx-auto w-full">
    <h3 className="text-lg font-semibold mb-4 text-gray-800">Edit Profile</h3>

    {/* FORM GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
            className="p-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-200 focus:ring outline-none"
            placeholder="Full Name"
            value={profile.username || ""}
            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
        />

        <input
            className="p-3 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
            readOnly
            value={profile.email || ""}
        />

        <input
            className="p-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-200 focus:ring outline-none"
            placeholder="Phone Number"
            value={profile.phone || ""}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
        />

        <input
            className="p-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-200 focus:ring outline-none"
            placeholder="City"
            value={profile.city || ""}
            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
        />

        <input
            className="p-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-200 focus:ring outline-none"
            placeholder="State"
            value={profile.state || ""}
            onChange={(e) => setProfile({ ...profile, state: e.target.value })}
        />

        <input
            className="p-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-200 focus:ring outline-none"
            placeholder="Country"
            value={profile.country || ""}
            onChange={(e) => setProfile({ ...profile, country: e.target.value })}
        />

        <input
            className="p-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-200 focus:ring outline-none md:col-span-2"
            placeholder="Full Address"
            value={profile.address || ""}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
        />
    </div>

    {/* SAVE BUTTON */}
    <div className="mt-6">
        <button
            onClick={save}
            disabled={saving}
            className="w-full sm:w-auto px-5 py-2 bg-blue-600 hover:bg-blue-700 transition text-white font-medium rounded"
        >
            {saving ? "Saving..." : "Save Changes"}
        </button>
    </div>
</div>

    );
}
