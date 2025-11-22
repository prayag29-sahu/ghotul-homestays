// /* eslint-disable @typescript-eslint/no-explicit-any */
// // // app/User/page.tsx
// // "use client";

// // import { useSearchParams } from "next/navigation";
// // import { useState, useEffect } from "react";

// // import Sidebar from "./components/Sidebar";
// // import Topbar from "./components/Topbar";

// // import OverviewSection from "./Sections/Overview";
// // import BookingsSection from "./Sections/Bookings";
// // import PaymentsSection from "./Sections/Payments";
// // import ProfileSection from "./Sections/Profile";
// // import ReviewsSection from "./Sections/Reviews";
// // import NotificationsSection from "./Sections/Notifications";
// // import SettingsSection from "./Sections/Settings";

// // export default function UserPage() {
// //     const params = useSearchParams();
// //     const email = params?.get("email") ?? null;

// //     const [user, setUser] = useState<any | null>(null);
// //     const [loadingUser, setLoadingUser] = useState(true);
// //     const [currentTab, setCurrentTab] = useState<
// //         "overview" | "bookings" | "payments" | "reviews" | "profile" | "notifications" | "settings"
// //     >("overview");

// //     useEffect(() => {
// //         if (!email) {
// //             setLoadingUser(false);
// //             return;
// //         }
// //         setLoadingUser(true);
// //         fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/byEmail?email=${encodeURIComponent(email)}`)
// //             .then((r) => r.json())
// //             .then((j) => {
// //                 setUser(j.data || null);
// //             })
// //             .catch((e) => {
// //                 console.error("fetch user error", e);
// //                 setUser(null);
// //             })
// //             .finally(() => setLoadingUser(false));
// //     }, [email]);

// //     if (!email) {
// //         return (
// //             <div className="min-h-screen flex items-center justify-center p-6">
// //                 <div className="text-center">
// //                     <h2 className="text-2xl font-bold">No user email provided</h2>
// //                     <p className="mt-2 text-gray-500">Open the dashboard from the navbar Account link.</p>
// //                 </div>
// //             </div>
// //         );
// //     }

// //     if (loadingUser) {
// //         return (
// //             <div className="min-h-screen flex items-center justify-center">
// //                 <div>Loading user...</div>
// //             </div>
// //         );
// //     }

// //     if (!user) {
// //         return (
// //             <div className="min-h-screen flex items-center justify-center">
// //                 <div>
// //                     <h2 className="text-xl font-semibold">User not found</h2>
// //                     <p className="text-sm text-gray-500">No account found for {email}</p>
// //                 </div>
// //             </div>
// //         );
// //     }

// //     const renderSection = () => {
// //         switch (currentTab) {
// //             case "overview":
// //                 return <OverviewSection user={user} />;
// //             case "bookings":
// //                 return <BookingsSection user={user} />;
// //             case "payments":
// //                 return <PaymentsSection user={user} />;
// //             case "reviews":
// //                 return <ReviewsSection user={user} />;
// //             case "profile":
// //                 return <ProfileSection user={user} />;
// //             case "notifications":
// //                 return <NotificationsSection user={user} />;
// //             case "settings":
// //                 return <SettingsSection user={user} />;
// //             default:
// //                 return <OverviewSection user={user} />;
// //         }
// //     };

// //     return (
// //         <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
// //             <aside className="w-72 hidden md:block">
// //                 <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} user={user} />
// //             </aside>

// //             <div className="flex-1">
// //                 <Topbar user={user} />
// //                 <div className="p-6 max-w-6xl mx-auto">{renderSection()}</div>
// //             </div>
// //         </div>
// //     );
// // }







// // "use client";

// // import { useEffect, useState } from "react";
// // import Sidebar from "./components/Sidebar";
// // import Topbar from "./components/Topbar";

// // import OverviewSection from "./Sections/Overview";
// // import BookingsSection from "./Sections/Bookings";
// // import PaymentsSection from "./Sections/Payments";
// // import ProfileSection from "./Sections/Profile";
// // import ReviewsSection from "./Sections/Reviews";
// // import NotificationsSection from "./Sections/Notifications";
// // import SettingsSection from "./Sections/Settings";
// // import "../../app/book-hostels-in-guwahati/Components/landing.css";

// // export default function UserPage({ searchParams }: any) {
// //     const email = searchParams?.email ?? null;

// //     const [user, setUser] = useState<any | null>(null);
// //     const [loadingUser, setLoadingUser] = useState(true);
// //     const [currentTab, setCurrentTab] = useState("overview");

// //     useEffect(() => {
// //         if (!email) {
// //             setLoadingUser(false);
// //             return;
// //         }
// //         fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/byEmail?email=${email}`)
// //             .then((r) => r.json())
// //             .then((j) => setUser(j.data || null))
// //             .finally(() => setLoadingUser(false));
// //     }, [email]);

// //     if (loadingUser) return <div className="p-10">Loading user…</div>;
// //     // if (!user) return <div className="p-10 text-red-500">User not found</div>;

// //     return (
// //         <>
// //         <div className="pt-20 bg-ghotul-gradient text-white"></div>
// //         <div className="flex min-h-screen">
// //             <aside className="hidden md:block w-72 border-r">
// //                 <Sidebar user={user} currentTab={currentTab} setCurrentTab={setCurrentTab} />
// //             </aside>

// //             <main className="flex-1">
// //                 <Topbar user={user} />

// //                 <div className="p-6">
// //                     {currentTab === "overview" && <OverviewSection user={user} />}
// //                     {currentTab === "bookings" && <BookingsSection user={user} />}
// //                     {currentTab === "payments" && <PaymentsSection user={user} />}
// //                     {currentTab === "profile" && <ProfileSection user={user} />}
// //                     {currentTab === "reviews" && <ReviewsSection user={user} />}
// //                     {currentTab === "notifications" && <NotificationsSection user={user} />}
// //                     {currentTab === "settings" && <SettingsSection user={user} />}
// //                 </div>
// //             </main>
// //         </div>
// //         </>
// //     );
// // }
















// "use client";

// import { useEffect, useState } from "react";
// import Sidebar from "./components/Sidebar";
// import Topbar from "./components/Topbar";

// import OverviewSection from "./Sections/Overview";
// import BookingsSection from "./Sections/Bookings";
// import PaymentsSection from "./Sections/Payments";
// import ProfileSection from "./Sections/Profile";
// import ReviewsSection from "./Sections/Reviews";
// import NotificationsSection from "./Sections/Notifications";
// import SettingsSection from "./Sections/Settings";

// export default function UserPage({ searchParams }: { searchParams: any }) {
//     const email = searchParams?.email || null;

//     const [user, setUser] = useState<any | null>(null);
//     const [loadingUser, setLoadingUser] = useState(true);
//     const [currentTab, setCurrentTab] = useState("overview");
//     console.log("EMAIL RECEIVED:", email);


//     // ----------------------------
//     // LOAD USER DATA FROM BACKEND
//     // ----------------------------
//     useEffect(() => {
//         if (!email) {
//             setLoadingUser(false);
//             return;
//         }

//         async function loadUser() {
//             try {
//                 const res = await fetch(
//                     `${process.env.NEXT_PUBLIC_API_URL}/api/user/byEmail?email=${email}`
//                 );
//                 const json = await res.json();
//                 setUser(json.data || null);
//             } catch (err) {
//                 console.error("User fetch error:", err);
//             } finally {
//                 setLoadingUser(false);
//             }
//         }

//         loadUser();
//     }, [email]);

//     // ----------------------------
//     // LOADING STATES
//     // ----------------------------
//     if (loadingUser) {
//         return <div className="p-10 text-gray-700">Loading user…</div>;
//     }

//     if (!user) {
//         return (
//             <div className="p-10 text-red-600 text-lg font-semibold">
//                 ❌ User not found
//                 <br />
//                 (Email: {email ? email : "No email received"})
//                 <br /><br />

//                 <div className="text-gray-700 text-sm">
//                     Debug:
//                     <br />1️⃣ URL me email mila? → <b>{String(email)}</b>
//                     <br />2️⃣ API hit ki → <b>/api/user/byEmail?email={email}</b>
//                     <br />3️⃣ DB me email exist karta?
//                 </div>
//             </div>
//         );
//     }


//     // ----------------------------
//     // MAIN DASHBOARD UI
//     // ----------------------------
//     return (
//         <>
//             <div className="pt-20 bg-ghotul-gradient text-white"></div>

//             <div className="flex min-h-screen bg-ghotul-gradient">

//                 {/* SIDEBAR */}
//                 <aside className="hidden md:block w-72 border-r border-gray-700">
//                     <Sidebar
//                         user={user}
//                         currentTab={currentTab}
//                         setCurrentTab={setCurrentTab}
//                     />
//                 </aside>

//                 {/* MAIN CONTENT */}
//                 <main className="flex-1 bg-white dark:bg-gray-900">
//                     <Topbar user={user} />

//                     <div className="p-6">
//                         {currentTab === "overview" && <OverviewSection user={user} />}
//                         {currentTab === "bookings" && <BookingsSection user={user} />}
//                         {currentTab === "payments" && <PaymentsSection user={user} />}
//                         {currentTab === "profile" && <ProfileSection user={user} />}
//                         {currentTab === "reviews" && <ReviewsSection user={user} />}
//                         {currentTab === "notifications" && (
//                             <NotificationsSection user={user} />
//                         )}
//                         {currentTab === "settings" && <SettingsSection user={user} />}
//                     </div>
//                 </main>
//             </div>
//         </>
//     );
// }







// app/User/page.tsx
"use client";

import { Suspense } from "react";
import UserPageContent from "./UserPageContent";

export default function UserPageWrapper() {
    return (
        <Suspense fallback={<div className="p-10">Loading user…</div>}>
            <UserPageContent />
        </Suspense>
    );
}
