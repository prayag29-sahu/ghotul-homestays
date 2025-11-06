// "use client";

// import { ReactNode } from "react";
// import { useAuth } from "../authContext";
// import HomeLayout from "./Homelayout";
// import Navbar from "@/components/Navbar/Navbar";
// import Footer from "@/components/Footer/Footer";
// import NavFoot from "@/components/Footer/ResponsiveNavFoot";

// interface LayoutWithAuthProps {
//     children: ReactNode;
// }

// export default function LayoutWithAuth({ children }: LayoutWithAuthProps) {
//     const { user } = useAuth();

//     return (
//         <HomeLayout>
//             {/* Navbar always renders */}
//             <Navbar user={user} />
//             {children}
//             <NavFoot />
//             <Footer />
//         </HomeLayout>
//     );
// }




"use client";

import { ReactNode } from "react";
import { useAuth } from "../authContext";
import HomeLayout from "./Homelayout";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import NavFoot from "@/components/Footer/ResponsiveNavFoot";
import { usePathname } from "next/navigation";

interface LayoutWithAuthProps {
    children: ReactNode;
}

export default function LayoutWithAuth({ children }: LayoutWithAuthProps) {
    const { user } = useAuth();
    const pathname = usePathname();

    // ✅ Hide Navbar & NavFoot only on Landing Page
    const hideNavbarAndNavFootAndFooter = pathname === "/landingpage" || pathname === "/landing";

    return (
        <HomeLayout>
            {/* ✅ Show Navbar everywhere except landing */}
            {!hideNavbarAndNavFootAndFooter && <Navbar user={user} />}

            {/* Page Content */}
            {children}

            {/* ✅ Show NavFoot everywhere except landing */}
            {!hideNavbarAndNavFootAndFooter && <NavFoot />}

            {/* ✅ Always show Footer */}
            {!hideNavbarAndNavFootAndFooter && <Footer />}

        </HomeLayout>
    );
}
