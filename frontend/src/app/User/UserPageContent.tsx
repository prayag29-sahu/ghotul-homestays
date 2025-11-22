/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import OverviewSection from "./Sections/Overview";
import BookingsSection from "./Sections/Bookings";
import PaymentsSection from "./Sections/Payments";
import ProfileSection from "./Sections/Profile";
import ReviewsSection from "./Sections/Reviews";
import NotificationsSection from "./Sections/Notifications";
import SettingsSection from "./Sections/Settings";

export default function UserPageContent() {
    const params = useSearchParams();
    const email = params.get("email");

    const [user, setUser] = useState<any | null>(null);
    const [loadingUser, setLoadingUser] = useState(true);
    const [currentTab, setCurrentTab] = useState("overview");

    console.log("EMAIL RECEIVED:", email);

    useEffect(() => {
        async function loadUser() {
            if (!email) {
                setLoadingUser(false);
                return;
            }

            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/byEmail?email=${email}`
                );

                const json = await res.json();
                setUser(json.data || null);
            } catch (err) {
                console.error("User fetch error:", err);
            } finally {
                setLoadingUser(false);
            }
        }

        loadUser();
    }, [email]);

    // LOADING
    if (loadingUser) {
        return <div className="p-10 text-gray-700">Loading user…</div>;
    }

    // USER NOT FOUND
    if (!user) {
        return (
            <div className="p-10 text-red-600 text-lg font-semibold">
                ❌ User not found
                <br />
                (Email: {email || "None"})
                <br /><br />
                <div className="text-gray-700 text-sm">
                    Debug:
                    <br />
                    1️⃣ URL email → <b>{String(email)}</b>
                    <br />
                    2️⃣ API called → <b>/api/user/byEmail?email={email}</b>
                </div>
            </div>
        );
    }

    // MAIN PAGE
    return (
        <>
            <div className="pt-20 bg-ghotul-gradient text-white"></div>

            <div className="flex min-h-screen bg-ghotul-gradient">

                <aside className="hidden md:block w-72 border-r border-gray-700">
                    <Sidebar
                        user={user}
                        currentTab={currentTab}
                        setCurrentTab={setCurrentTab}
                    />
                </aside>

                <main className="flex-1 bg-white dark:bg-gray-900">
                    <Topbar user={user} />

                    <div className="p-6">
                        {currentTab === "overview" && <OverviewSection user={user} />}
                        {currentTab === "bookings" && <BookingsSection user={user} />}
                        {currentTab === "payments" && <PaymentsSection user={user} />}
                        {currentTab === "profile" && <ProfileSection user={user} />}
                        {currentTab === "reviews" && <ReviewsSection user={user} />}
                        {currentTab === "notifications" && (
                            <NotificationsSection user={user} />
                        )}
                        {currentTab === "settings" && <SettingsSection user={user} />}
                    </div>
                </main>
            </div>
        </>
    );
}
